import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"

const router = Router()

router.get("/similar/:productId", async (req: Request, res: Response) => {
  const product = await prisma.product.findUnique({ where: { id: req.params.productId } })
  if (!product) return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Producto no encontrado" } })

  const similar = await prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
      isActive: true,
    },
    include: {
      category: { select: { name: true } },
      supplier: { select: { id: true, avgRating: true, user: { select: { name: true } } } },
      images: { where: { isPrimary: true }, take: 1 },
    },
    orderBy: { price: "asc" },
    take: 10,
  })

  return res.json({ success: true, data: { current: product, similar } })
})

router.get("/by-category/:categoryId", async (req: Request, res: Response) => {
  const products = await prisma.product.findMany({
    where: { categoryId: req.params.categoryId, isActive: true },
    include: {
      supplier: { select: { id: true, avgRating: true, user: { select: { name: true } } } },
      images: { where: { isPrimary: true }, take: 1 },
    },
    orderBy: { price: "asc" },
  })
  return res.json({ success: true, data: products })
})

router.post("/compare", async (req: Request, res: Response) => {
  const { ids } = req.body
  if (!ids || !Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({ success: false, error: { code: "INVALID_IDS", message: "Se requieren IDs de productos" } })
  }

  const products = await prisma.product.findMany({
    where: { id: { in: ids }, isActive: true },
    include: {
      category: { select: { name: true } },
      supplier: { select: { id: true, avgRating: true, totalReviews: true, user: { select: { name: true } } } },
      images: { where: { isPrimary: true }, take: 1 },
    },
  })
  return res.json({ success: true, data: products })
})

router.get("/search", async (req: Request, res: Response) => {
  const { q } = req.query
  if (!q || String(q).length < 2) {
    return res.status(400).json({ success: false, error: { code: "INVALID_QUERY", message: "Mínimo 2 caracteres" } })
  }

  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      name: { contains: String(q) },
    },
    include: {
      category: { select: { name: true } },
      supplier: { select: { id: true, avgRating: true, user: { select: { name: true } } } },
      images: { where: { isPrimary: true }, take: 1 },
    },
    orderBy: { price: "asc" },
    take: 20,
  })
  return res.json({ success: true, data: products })
})

export default router
