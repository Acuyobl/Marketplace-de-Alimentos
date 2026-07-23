import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"
import { authenticate } from "../middleware/auth"

const router = Router()

const PLANS = [
  { id: "free", name: "Gratuito", price: 0, currency: "USD", interval: "month", maxProducts: 20, featured: false, commissionRate: 8 },
  { id: "basico", name: "Básico", price: 29, currency: "USD", interval: "month", maxProducts: 50, featured: false, commissionRate: 6 },
  { id: "pro", name: "Pro", price: 79, currency: "USD", interval: "month", maxProducts: -1, featured: true, commissionRate: 4 },
  { id: "enterprise", name: "Enterprise", price: 199, currency: "USD", interval: "month", maxProducts: -1, featured: true, commissionRate: 2.5 },
]

router.get("/plans", (_req: Request, res: Response) => {
  return res.json({ success: true, data: PLANS })
})

router.get("/supplier", authenticate, async (req: Request, res: Response) => {
  const supplier = await prisma.supplier.findUnique({ where: { userId: req.user!.userId } })
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const plan = PLANS.find(p => p.id === supplier.subscriptionPlan) || PLANS[0]
  const productCount = await prisma.product.count({ where: { supplierId: supplier.id } })
  const subscription = await prisma.subscription.findFirst({
    where: { supplierId: supplier.id, status: "active" },
    orderBy: { createdAt: "desc" },
  })

  return res.json({
    success: true,
    data: { plan, productCount, maxProducts: plan.maxProducts, subscription, supplier },
  })
})

router.post("/supplier/subscribe", authenticate, async (req: Request, res: Response) => {
  const supplier = await prisma.supplier.findUnique({ where: { userId: req.user!.userId } })
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const { planId } = req.body
  const plan = PLANS.find(p => p.id === planId)
  if (!plan) return res.status(400).json({ success: false, error: { code: "INVALID_PLAN", message: "Plan inválido" } })

  if (plan.id === "free") {
    await prisma.supplier.update({
      where: { id: supplier.id },
      data: { subscriptionPlan: "free", commissionRate: plan.commissionRate, subscriptionEnd: null },
    })
    return res.json({ success: true, data: { plan, message: "Cambiado a plan gratuito" } })
  }

  const endDate = new Date()
  endDate.setMonth(endDate.getMonth() + 1)

  await prisma.subscription.create({
    data: {
      supplierId: supplier.id,
      plan: plan.id,
      status: "active",
      price: plan.price,
      currency: plan.currency,
      billingCycle: "monthly",
      startsAt: new Date(),
      endsAt: endDate,
    },
  })

  await prisma.supplier.update({
    where: { id: supplier.id },
    data: { subscriptionPlan: plan.id, commissionRate: plan.commissionRate, subscriptionEnd: endDate },
  })

  return res.json({ success: true, data: { plan, message: `Suscripción ${plan.name} activada` } })
})

router.post("/supplier/cancel", authenticate, async (req: Request, res: Response) => {
  const supplier = await prisma.supplier.findUnique({ where: { userId: req.user!.userId } })
  if (!supplier) return res.status(403).json({ success: false, error: { code: "NOT_A_SUPPLIER", message: "No eres proveedor" } })

  const sub = await prisma.subscription.findFirst({
    where: { supplierId: supplier.id, status: "active" },
    orderBy: { createdAt: "desc" },
  })
  if (sub) {
    await prisma.subscription.update({ where: { id: sub.id }, data: { status: "cancelled", cancelledAt: new Date() } })
  }

  await prisma.supplier.update({
    where: { id: supplier.id },
    data: { subscriptionPlan: "free", commissionRate: 8, subscriptionEnd: null },
  })

  return res.json({ success: true, data: { message: "Suscripción cancelada, cambiado a plan gratuito" } })
})

export { PLANS }
export default router
