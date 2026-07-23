import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"
import { authenticate, authorize } from "../middleware/auth"
import { createNotification } from "./notifications"

const router = Router()
router.use(authenticate, authorize("admin"))

router.get("/users", async (_req: Request, res: Response) => {
  const users = await prisma.user.findMany({
    select: { id: true, email: true, name: true, role: true, isActive: true, emailVerified: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  })
  return res.json({ success: true, data: users })
})

router.patch("/users/:id", async (req: Request, res: Response) => {
  const { role, isActive } = req.body
  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { ...(role && { role }), ...(isActive !== undefined && { isActive }) },
    select: { id: true, email: true, name: true, role: true, isActive: true },
  })
  return res.json({ success: true, data: user })
})

router.get("/suppliers", async (_req: Request, res: Response) => {
  const suppliers = await prisma.supplier.findMany({
    include: {
      user: { select: { name: true, email: true } },
      _count: { select: { products: true, orderItems: true } },
    },
    orderBy: { createdAt: "desc" },
  })
  return res.json({ success: true, data: suppliers })
})

router.patch("/suppliers/:id", async (req: Request, res: Response) => {
  const { isVerified, isFeatured, featuredUntil, subscriptionPlan, commissionRate } = req.body
  const supplier = await prisma.supplier.update({
    where: { id: req.params.id },
    data: { isVerified, isFeatured, featuredUntil: featuredUntil ? new Date(featuredUntil) : undefined, subscriptionPlan, commissionRate },
  })
  return res.json({ success: true, data: supplier })
})

router.get("/orders", async (req: Request, res: Response) => {
  const { page = "1", limit = "20", status } = req.query
  const pageNum = Math.max(1, Number(page))
  const limitNum = Math.min(50, Math.max(1, Number(limit)))
  const where: Record<string, unknown> = {}
  if (status) where.status = String(status)

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: { user: { select: { name: true, email: true } }, _count: { select: { items: true } } },
      skip: (pageNum - 1) * limitNum,
      take: limitNum,
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.count({ where }),
  ])
  return res.json({ success: true, data: orders, meta: { page: pageNum, perPage: limitNum, total, totalPages: Math.ceil(total / limitNum) } })
})

router.patch("/orders/:id/status", async (req: Request, res: Response) => {
  const { status } = req.body
  const data: Record<string, unknown> = { status }
  if (status === "delivered") data.deliveredAt = new Date()
  if (status === "cancelled") data.cancelledAt = new Date()
  const order = await prisma.order.update({ where: { id: req.params.id }, data, include: { user: { select: { id: true } } } })
  await createNotification(order.userId, "order_status", `Orden ${order.orderNumber} actualizada`, `Estado cambiado a: ${status}`)
  return res.json({ success: true, data: order })
})

router.get("/reports/sales", async (_req: Request, res: Response) => {
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  const [totalOrders, totalRevenue, ordersByStatus, recentOrders, totalUsers, totalSuppliers] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true }, where: { status: { not: "cancelled" } } }),
    prisma.order.groupBy({ by: ["status"], _count: true }),
    prisma.order.findMany({ where: { createdAt: { gte: thirtyDaysAgo } }, orderBy: { createdAt: "desc" }, take: 5,
      include: { user: { select: { name: true } } },
    }),
    prisma.user.count(),
    prisma.supplier.count(),
  ])
  return res.json({
    success: true,
    data: { totalSales: totalRevenue._sum.total || 0, totalOrders, totalUsers, totalSuppliers, ordersByStatus, recentOrders },
  })
})

router.get("/reports/providers", async (_req: Request, res: Response) => {
  const suppliers = await prisma.supplier.findMany({
    include: { user: { select: { name: true, email: true } }, _count: { select: { products: true, orderItems: true } } },
  })
  return res.json({ success: true, data: suppliers })
})

export default router
