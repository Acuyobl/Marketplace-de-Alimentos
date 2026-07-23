import { Router, Request, Response } from "express"
import { Prisma } from "@prisma/client"
import { prisma } from "../lib/prisma"
import { authenticate } from "../middleware/auth"

const router = Router()

router.get("/", async (req: Request, res: Response) => {
  const { search, categoryId, supplierId, minPrice, maxPrice, page = "1", limit = "20" } = req.query

  const where: Prisma.ProductWhereInput = { isActive: true }

  if (categoryId) where.categoryId = String(categoryId)
  if (supplierId) where.supplierId = String(supplierId)
  if (minPrice || maxPrice) {
    where.price = {}
    if (minPrice) where.price.gte = Number(minPrice)
    if (maxPrice) where.price.lte = Number(maxPrice)
  }
  if (search) {
    where.OR = [
      { name: { contains: String(search) } },
      { description: { contains: String(search) } },
    ]
  }

  const pageNum = Math.max(1, Number(page))
  const limitNum = Math.min(50, Math.max(1, Number(limit)))

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        category: true,
        images: { where: { isPrimary: true }, take: 1 },
        supplier: { select: { id: true, avgRating: true, user: { select: { name: true } } } },
      },
      skip: (pageNum - 1) * limitNum,
      take: limitNum,
      orderBy: { createdAt: "desc" },
    }),
    prisma.product.count({ where }),
  ])

  return res.json({
    success: true,
    data: products,
    meta: { page: pageNum, perPage: limitNum, total, totalPages: Math.ceil(total / limitNum) },
  })
})

router.get("/:slug", async (req: Request, res: Response) => {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      variants: { where: { isActive: true } },
      supplier: {
        select: { id: true, avgRating: true, totalReviews: true, user: { select: { name: true } } },
      },
      category: true,
    },
  })

  if (!product) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Producto no encontrado" } })
  }

  return res.json({ success: true, data: product })
})

const PLAN_LIMITS: Record<string, number> = { free: 20, basico: 50, pro: -1, enterprise: -1 }

router.post("/", authenticate, async (req: Request, res: Response) => {
  const supplier = await prisma.supplier.findUnique({ where: { userId: req.user!.userId } })
  if (!supplier) {
    return res.status(403).json({
      success: false,
      error: { code: "NOT_A_SUPPLIER", message: "Solo proveedores pueden crear productos" },
    })
  }

  const maxProducts = PLAN_LIMITS[supplier.subscriptionPlan] ?? 20
  if (maxProducts !== -1) {
    const productCount = await prisma.product.count({ where: { supplierId: supplier.id } })
    if (productCount >= maxProducts) {
      return res.status(403).json({
        success: false,
        error: { code: "PLAN_LIMIT", message: `Tu plan ${supplier.subscriptionPlan} permite máximo ${maxProducts} productos. Actualiza tu plan.` },
      })
    }
  }

  const { name, slug, categoryId, price, unitType, description, stock, sku, barcode, unitValue, minOrderQty, maxOrderQty } = req.body

  const product = await prisma.product.create({
    data: {
      supplierId: supplier.id,
      categoryId,
      name,
      slug: slug || name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") + "-" + Date.now(),
      price,
      unitType: unitType || "kg",
      description,
      stock: stock ?? 0,
      sku,
      barcode,
      unitValue,
      minOrderQty: minOrderQty ?? 1,
      maxOrderQty,
    },
  })

  return res.status(201).json({ success: true, data: product })
})

router.patch("/:id", authenticate, async (req: Request, res: Response) => {
  const product = await prisma.product.findUnique({ where: { id: req.params.id }, include: { supplier: true } })
  if (!product) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Producto no encontrado" } })
  }
  if (product.supplier.userId !== req.user!.userId && req.user!.role !== "admin") {
    return res.status(403).json({ success: false, error: { code: "FORBIDDEN", message: "No puedes editar este producto" } })
  }

  const updated = await prisma.product.update({
    where: { id: req.params.id },
    data: req.body,
  })

  return res.json({ success: true, data: updated })
})

export default router
