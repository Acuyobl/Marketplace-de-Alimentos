import { Router, Request, Response } from "express"
import { prisma } from "../lib/prisma"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

router.get("/", async (_req: Request, res: Response) => {
  const categories = await prisma.category.findMany({
    where: { isActive: true },
    include: { children: { where: { isActive: true } } },
    orderBy: { sortOrder: "asc" },
  })
  return res.json({ success: true, data: categories })
})

router.get("/:slug", async (req: Request, res: Response) => {
  const category = await prisma.category.findUnique({
    where: { slug: req.params.slug },
    include: {
      children: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
      parent: true,
    },
  })
  if (!category) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Categoría no encontrada" } })
  }
  return res.json({ success: true, data: category })
})

router.post("/", authenticate, authorize("admin"), async (req: Request, res: Response) => {
  const { name, slug, description, parentId, sortOrder } = req.body
  const category = await prisma.category.create({
    data: { name, slug, description, parentId, sortOrder: sortOrder ?? 0 },
  })
  return res.status(201).json({ success: true, data: category })
})

router.patch("/:id", authenticate, authorize("admin"), async (req: Request, res: Response) => {
  const { name, slug, description, parentId, sortOrder, isActive } = req.body
  const category = await prisma.category.update({
    where: { id: req.params.id },
    data: { name, slug, description, parentId, sortOrder, isActive },
  })
  return res.json({ success: true, data: category })
})

router.delete("/:id", authenticate, authorize("admin"), async (req: Request, res: Response) => {
  const hasProducts = await prisma.product.findFirst({ where: { categoryId: req.params.id } })
  if (hasProducts) {
    return res.status(400).json({
      success: false,
      error: { code: "HAS_PRODUCTS", message: "No se puede eliminar: la categoría tiene productos" },
    })
  }
  await prisma.category.update({ where: { id: req.params.id }, data: { isActive: false } })
  return res.json({ success: true, data: null })
})

export default router
