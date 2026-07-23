import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"
import { authenticate } from "../middleware/auth"

const router = Router()

router.post("/create-intent", authenticate, async (req: Request, res: Response) => {
  const { orderId, method } = req.body

  const order = await prisma.order.findUnique({ where: { id: orderId } })
  if (!order || order.userId !== req.user!.userId) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Orden no encontrada" } })
  }

  if (order.status !== "pending") {
    return res.status(400).json({
      success: false,
      error: { code: "INVALID_STATUS", message: "La orden no está pendiente de pago" },
    })
  }

  const payment = await prisma.payment.create({
    data: {
      orderId: order.id,
      method,
      amount: Number(order.total),
      status: "pending",
    },
  })

  return res.status(201).json({
    success: true,
    data: {
      paymentId: payment.id,
      amount: payment.amount,
      method: payment.method,
      status: payment.status,
    },
  })
})

router.post("/confirm", authenticate, async (req: Request, res: Response) => {
  const { paymentId } = req.body

  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { order: true },
  })

  if (!payment || payment.order.userId !== req.user!.userId) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Pago no encontrado" } })
  }

  const [updatedPayment] = await prisma.$transaction([
    prisma.payment.update({
      where: { id: paymentId },
      data: { status: "completed", paidAt: new Date() },
    }),
    prisma.order.update({
      where: { id: payment.orderId },
      data: { status: "confirmed", paidAt: new Date() },
    }),
  ])

  return res.json({ success: true, data: updatedPayment })
})

export default router
