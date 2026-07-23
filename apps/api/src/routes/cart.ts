import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"
import { authenticate } from "../middleware/auth"

const router = Router()

router.get("/", authenticate, async (req: Request, res: Response) => {
  let cart = await prisma.cart.findUnique({
    where: { userId: req.user!.userId },
    include: {
      items: {
        include: {
          product: { include: { images: { where: { isPrimary: true }, take: 1 }, supplier: { select: { id: true } } } },
        },
      },
    },
  })

  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId: req.user!.userId },
      include: { items: { include: { product: { include: { images: { where: { isPrimary: true }, take: 1 }, supplier: { select: { id: true } } } } } } },
    })
  }

  const subtotal = cart.items.reduce((sum, item) => sum + Number(item.unitPrice) * Number(item.quantity), 0)

  return res.json({ success: true, data: { ...cart, subtotal } })
})

router.post("/items", authenticate, async (req: Request, res: Response) => {
  const { productId, quantity = 1 } = req.body

  const product = await prisma.product.findUnique({ where: { id: productId } })
  if (!product || !product.isActive) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Producto no encontrado" } })
  }
  if (quantity > Number(product.stock)) {
    return res.status(400).json({ success: false, error: { code: "INSUFFICIENT_STOCK", message: "Stock insuficiente" } })
  }

  let cart = await prisma.cart.findUnique({ where: { userId: req.user!.userId } })
  if (!cart) {
    cart = await prisma.cart.create({ data: { userId: req.user!.userId } })
  }

  const existing = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId: cart.id, productId } },
  })

  if (existing) {
    const newQty = Number(existing.quantity) + Number(quantity)
    await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: newQty, unitPrice: Number(product.price) },
    })
  } else {
    await prisma.cartItem.create({
      data: { cartId: cart.id, productId, quantity, unitPrice: Number(product.price) },
    })
  }

  const updated = await prisma.cart.findUnique({
    where: { id: cart.id },
    include: { items: { include: { product: { include: { images: { where: { isPrimary: true }, take: 1 } } } } } },
  })

  return res.status(201).json({ success: true, data: updated })
})

router.patch("/items/:id", authenticate, async (req: Request, res: Response) => {
  const { quantity } = req.body

  const item = await prisma.cartItem.findUnique({
    where: { id: req.params.id },
    include: { cart: true, product: true },
  })

  if (!item || item.cart.userId !== req.user!.userId) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Item no encontrado" } })
  }

  if (quantity > Number(item.product.stock)) {
    return res.status(400).json({ success: false, error: { code: "INSUFFICIENT_STOCK", message: "Stock insuficiente" } })
  }

  const updated = await prisma.cartItem.update({
    where: { id: req.params.id },
    data: { quantity },
    include: { product: { include: { images: { where: { isPrimary: true }, take: 1 } } } },
  })

  return res.json({ success: true, data: updated })
})

router.delete("/items/:id", authenticate, async (req: Request, res: Response) => {
  const item = await prisma.cartItem.findUnique({
    where: { id: req.params.id },
    include: { cart: true },
  })

  if (!item || item.cart.userId !== req.user!.userId) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Item no encontrado" } })
  }

  await prisma.cartItem.delete({ where: { id: req.params.id } })

  return res.json({ success: true, data: null })
})

router.delete("/", authenticate, async (req: Request, res: Response) => {
  const cart = await prisma.cart.findUnique({ where: { userId: req.user!.userId } })
  if (cart) {
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } })
  }
  return res.json({ success: true, data: null })
})

export default router
