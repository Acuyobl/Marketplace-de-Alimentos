import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"
import { authenticate } from "../middleware/auth"

const router = Router()

router.get("/zones/:supplierId", async (req: Request, res: Response) => {
  const zones = await prisma.supplierDeliveryZone.findMany({
    where: { supplierId: req.params.supplierId, isActive: true },
    orderBy: { name: "asc" },
  })
  return res.json({ success: true, data: zones })
})

router.post("/calculate", authenticate, async (req: Request, res: Response) => {
  const { zoneId, items } = req.body

  const zone = await prisma.supplierDeliveryZone.findUnique({ where: { id: zoneId } })
  if (!zone) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Zona no encontrada" } })
  }

  const subtotal = items?.reduce?.((s: number, i: any) => s + Number(i.price) * Number(i.quantity), 0) || 0
  let shippingCost = zone.baseRate

  if (subtotal >= zone.minOrderForFree) {
    shippingCost = 0
  }

  return res.json({
    success: true,
    data: { shippingCost, baseRate: zone.baseRate, minOrderForFree: zone.minOrderForFree, estimatedDays: zone.estimatedDays },
  })
})

export default router
