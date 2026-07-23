import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"
import { authenticate } from "../middleware/auth"

const router = Router()

router.get("/product/:productId", async (req: Request, res: Response) => {
  const reviews = await prisma.review.findMany({
    where: { productId: req.params.productId, isApproved: true },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
    take: 20,
  })

  const avg = await prisma.review.aggregate({
    where: { productId: req.params.productId, isApproved: true },
    _avg: { rating: true },
    _count: true,
  })

  return res.json({
    success: true,
    data: { reviews, avgRating: avg._avg.rating || 0, totalReviews: avg._count },
  })
})

router.get("/supplier/:supplierId", async (req: Request, res: Response) => {
  const reviews = await prisma.review.findMany({
    where: { supplierId: req.params.supplierId, isApproved: true },
    include: { user: { select: { name: true } }, product: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
    take: 20,
  })

  const avg = await prisma.review.aggregate({
    where: { supplierId: req.params.supplierId, isApproved: true },
    _avg: { rating: true },
    _count: true,
  })

  return res.json({
    success: true,
    data: { reviews, avgRating: avg._avg.rating || 0, totalReviews: avg._count },
  })
})

router.post("/", authenticate, async (req: Request, res: Response) => {
  const { orderId, productId, rating, title, comment } = req.body

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { where: { productId }, include: { supplier: true } } },
  })
  if (!order || order.userId !== req.user!.userId) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Orden no encontrada" } })
  }
  if (order.status !== "delivered") {
    return res.status(400).json({ success: false, error: { code: "INVALID_STATUS", message: "Solo puedes reseñar órdenes entregadas" } })
  }

  const item = order.items[0]
  if (!item) {
    return res.status(400).json({ success: false, error: { code: "INVALID_PRODUCT", message: "Producto no está en esta orden" } })
  }

  const existing = await prisma.review.findUnique({
    where: { orderId_productId: { orderId, productId } },
  })
  if (existing) {
    return res.status(409).json({ success: false, error: { code: "ALREADY_REVIEWED", message: "Ya reseñaste este producto en esta orden" } })
  }

  const review = await prisma.review.create({
    data: {
      orderId, productId,
      supplierId: item.supplierId,
      userId: req.user!.userId,
      rating, title, comment,
      isVerifiedPurchase: true,
      isApproved: true,
    },
  })

  const avg = await prisma.review.aggregate({
    where: { supplierId: item.supplierId, isApproved: true },
    _avg: { rating: true },
  })
  await prisma.supplier.update({
    where: { id: item.supplierId },
    data: { avgRating: avg._avg.rating || 0 },
  })

  return res.status(201).json({ success: true, data: review })
})

export default router
