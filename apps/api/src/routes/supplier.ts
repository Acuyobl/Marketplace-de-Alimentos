import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"
import { authenticate } from "../middleware/auth"

const router = Router()
router.use(authenticate)

async function getSupplier(userId: string) {
  return prisma.supplier.findUnique({ where: { userId } })
}

router.get("/dashboard", async (req: Request, res: Response) => {
  const supplier = await getSupplier(req.user!.userId)
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const [totalProducts, activeProducts, totalOrders, totalRevenue, recentOrders] = await Promise.all([
    prisma.product.count({ where: { supplierId: supplier.id } }),
    prisma.product.count({ where: { supplierId: supplier.id, isActive: true } }),
    prisma.orderItem.count({ where: { supplierId: supplier.id } }),
    prisma.orderItem.aggregate({ _sum: { subtotal: true }, where: { supplierId: supplier.id } }),
    prisma.orderItem.findMany({
      where: { supplierId: supplier.id },
      include: { order: { select: { orderNumber: true, status: true, createdAt: true, user: { select: { name: true } } } }, product: { select: { name: true } } },
      orderBy: { createdAt: "desc" }, take: 10,
    }),
  ])

  return res.json({
    success: true,
    data: {
      supplier,
      stats: { totalProducts, activeProducts, totalOrders, totalRevenue: totalRevenue._sum.subtotal || 0 },
      recentOrders,
    },
  })
})

router.get("/products", async (req: Request, res: Response) => {
  const supplier = await getSupplier(req.user!.userId)
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const products = await prisma.product.findMany({
    where: { supplierId: supplier.id },
    include: { category: { select: { name: true } }, _count: { select: { orderItems: true } } },
    orderBy: { createdAt: "desc" },
  })
  return res.json({ success: true, data: products })
})

router.get("/orders", async (req: Request, res: Response) => {
  const supplier = await getSupplier(req.user!.userId)
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const { page = "1", limit = "20" } = req.query
  const pageNum = Math.max(1, Number(page))
  const limitNum = Math.min(50, Math.max(1, Number(limit)))
  const where = { supplierId: supplier.id }

  const [items, total] = await Promise.all([
    prisma.orderItem.findMany({
      where,
      include: { order: { select: { orderNumber: true, status: true, createdAt: true, user: { select: { name: true } } } }, product: { select: { name: true, slug: true } } },
      skip: (pageNum - 1) * limitNum, take: limitNum, orderBy: { createdAt: "desc" },
    }),
    prisma.orderItem.count({ where }),
  ])
  return res.json({ success: true, data: items, meta: { page: pageNum, perPage: limitNum, total, totalPages: Math.ceil(total / limitNum) } })
})

router.get("/delivery-zones", async (req: Request, res: Response) => {
  const supplier = await getSupplier(req.user!.userId)
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const zones = await prisma.supplierDeliveryZone.findMany({
    where: { supplierId: supplier.id },
    orderBy: { name: "asc" },
  })
  return res.json({ success: true, data: zones })
})

router.post("/delivery-zones", async (req: Request, res: Response) => {
  const supplier = await getSupplier(req.user!.userId)
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const { name, baseRate, ratePerKm, minOrderForFree, estimatedDays } = req.body
  const zone = await prisma.supplierDeliveryZone.create({
    data: { supplierId: supplier.id, name, baseRate, ratePerKm, minOrderForFree, estimatedDays },
  })
  return res.status(201).json({ success: true, data: zone })
})

router.put("/delivery-zones/:id", async (req: Request, res: Response) => {
  const supplier = await getSupplier(req.user!.userId)
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const zone = await prisma.supplierDeliveryZone.findFirst({ where: { id: req.params.id, supplierId: supplier.id } })
  if (!zone) return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Zona no encontrada" } })

  const updated = await prisma.supplierDeliveryZone.update({ where: { id: req.params.id }, data: req.body })
  return res.json({ success: true, data: updated })
})

router.delete("/delivery-zones/:id", async (req: Request, res: Response) => {
  const supplier = await getSupplier(req.user!.userId)
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const zone = await prisma.supplierDeliveryZone.findFirst({ where: { id: req.params.id, supplierId: supplier.id } })
  if (!zone) return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Zona no encontrada" } })

  await prisma.supplierDeliveryZone.delete({ where: { id: req.params.id } })
  return res.json({ success: true, data: null })
})

export default router
