import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"
import { authenticate } from "../middleware/auth"
import { createNotification } from "./notifications"

const router = Router()

function generateOrderNumber(): string {
  const date = new Date()
  const y = date.getFullYear().toString().slice(2)
  const m = (date.getMonth() + 1).toString().padStart(2, "0")
  const d = date.getDate().toString().padStart(2, "0")
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase()
  return `ORD-${y}${m}${d}-${rand}`
}

router.post("/", authenticate, async (req: Request, res: Response) => {
  const { deliveryMethod, deliveryAddress, notes, scheduledDate, deliveryZoneId, shippingCost: reqShippingCost } = req.body

  const cart = await prisma.cart.findUnique({
    where: { userId: req.user!.userId },
    include: { items: { include: { product: true } } },
  })

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ success: false, error: { code: "EMPTY_CART", message: "El carrito está vacío" } })
  }

  for (const item of cart.items) {
    if (Number(item.quantity) > Number(item.product.stock)) {
      return res.status(400).json({
        success: false,
        error: { code: "INSUFFICIENT_STOCK", message: `Stock insuficiente para: ${item.product.name}` },
      })
    }
  }

  const subtotal = cart.items.reduce((sum, i) => sum + Number(i.unitPrice) * Number(i.quantity), 0)
  const shippingCost = reqShippingCost ?? (deliveryMethod === "delivery" ? Math.round(subtotal * 0.08) : 0)
  const total = subtotal + shippingCost
  const orderNumber = generateOrderNumber()

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId: req.user!.userId,
      status: "pending",
      subtotal,
      shippingCost,
      total,
      deliveryMethod,
      deliveryAddress,
      notes,
      scheduledDate: scheduledDate ? new Date(scheduledDate) : null,
      items: {
        create: cart.items.map((item) => ({
          productId: item.productId,
          productName: item.product.name,
          sku: item.product.sku,
          quantity: Number(item.quantity),
          unitPrice: Number(item.unitPrice),
          subtotal: Number(item.unitPrice) * Number(item.quantity),
          supplierId: item.product.supplierId,
          commissionRate: 8,
          commissionAmount: Math.round(Number(item.unitPrice) * Number(item.quantity) * 0.08),
        })),
      },
    },
    include: { items: true },
  })

  await prisma.cartItem.deleteMany({ where: { cartId: cart.id } })

  for (const item of cart.items) {
    await prisma.product.update({
      where: { id: item.productId },
      data: { stock: { decrement: Number(item.quantity) } },
    })
  }

  await createNotification(req.user!.userId, "order_created", `Orden ${orderNumber} creada`, `Tu orden por ₡${total.toLocaleString()} ha sido creada.`)
  const uniqueSuppliers = [...new Set(cart.items.map((i) => i.product.supplierId))]
  for (const sid of uniqueSuppliers) {
    const s = await prisma.supplier.findUnique({ where: { id: sid } })
    if (s) {
      await createNotification(s.userId, "new_order", `Nuevo pedido ${orderNumber}`, `Tienes un nuevo pedido en tu tienda.`)
    }
  }

  return res.status(201).json({ success: true, data: order })
})

router.get("/", authenticate, async (req: Request, res: Response) => {
  const { page = "1", limit = "20" } = req.query
  const pageNum = Math.max(1, Number(page))
  const limitNum = Math.min(50, Math.max(1, Number(limit)))

  const where = { userId: req.user!.userId }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: { items: { include: { product: { select: { slug: true } } } }, _count: { select: { items: true } } },
      skip: (pageNum - 1) * limitNum,
      take: limitNum,
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.count({ where }),
  ])

  return res.json({
    success: true,
    data: orders,
    meta: { page: pageNum, perPage: limitNum, total, totalPages: Math.ceil(total / limitNum) },
  })
})

router.get("/:id", authenticate, async (req: Request, res: Response) => {
  const order = await prisma.order.findUnique({
    where: { id: req.params.id },
    include: {
      items: { include: { product: { select: { slug: true, images: { where: { isPrimary: true }, take: 1 } } } } },
      payments: true,
    },
  })

  if (!order || order.userId !== req.user!.userId) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Orden no encontrada" } })
  }

  return res.json({ success: true, data: order })
})

router.patch("/:id/cancel", authenticate, async (req: Request, res: Response) => {
  const order = await prisma.order.findUnique({
    where: { id: req.params.id },
    include: { items: true },
  })

  if (!order || order.userId !== req.user!.userId) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Orden no encontrada" } })
  }

  if (!["pending", "confirmed"].includes(order.status)) {
    return res.status(400).json({
      success: false,
      error: { code: "INVALID_STATUS", message: "Solo se pueden cancelar órdenes pendientes o confirmadas" },
    })
  }

  await prisma.order.update({
    where: { id: req.params.id },
    data: { status: "cancelled", cancelledAt: new Date(), cancelReason: req.body.reason },
  })

  for (const item of order.items) {
    await prisma.product.update({
      where: { id: item.productId },
      data: { stock: { increment: Number(item.quantity) } },
    })
  }

  await createNotification(req.user!.userId, "order_cancelled", `Orden ${order.orderNumber} cancelada`, `Tu orden ha sido cancelada.`)

  return res.json({ success: true, data: null })
})

export default router
