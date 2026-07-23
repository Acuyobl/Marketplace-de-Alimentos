import { Router, Request, Response } from "express"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { prisma } from "../lib/prisma"
import { signToken } from "../lib/jwt"
import { authenticate } from "../middleware/auth"

const router = Router()

const registerSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
  name: z.string().min(1, "Nombre requerido"),
  role: z.enum(["cliente", "proveedor"]).default("cliente"),
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

router.post("/register", async (req: Request, res: Response) => {
  const parsed = registerSchema.safeParse(req.body)
  if (!parsed) {
    return res.status(400).json({ success: false, error: { code: "VALIDATION_ERROR", message: "Datos inválidos" } })
  }

  const { email, password, name, role } = parsed.data!

  const exists = await prisma.user.findUnique({ where: { email } })
  if (exists) {
    return res.status(409).json({ success: false, error: { code: "EMAIL_EXISTS", message: "El email ya está registrado" } })
  }

  const passwordHash = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: { email, passwordHash, name, role },
  })

  if (role === "proveedor") {
    await prisma.supplier.create({
      data: { userId: user.id },
    })
  }

  const token = signToken({ userId: user.id, role: user.role })

  return res.status(201).json({
    success: true,
    data: { token, user: { id: user.id, email: user.email, name: user.name, role: user.role } },
  })
})

router.post("/login", async (req: Request, res: Response) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed) {
    return res.status(400).json({ success: false, error: { code: "VALIDATION_ERROR", message: "Datos inválidos" } })
  }

  const { email, password } = parsed.data!

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return res.status(401).json({ success: false, error: { code: "INVALID_CREDENTIALS", message: "Email o contraseña incorrectos" } })
  }

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) {
    return res.status(401).json({ success: false, error: { code: "INVALID_CREDENTIALS", message: "Email o contraseña incorrectos" } })
  }

  const token = signToken({ userId: user.id, role: user.role })

  return res.json({
    success: true,
    data: { token, user: { id: user.id, email: user.email, name: user.name, role: user.role } },
  })
})

router.get("/me", authenticate, async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.userId },
    select: { id: true, email: true, name: true, role: true, phone: true, avatarUrl: true, createdAt: true },
  })

  if (!user) {
    return res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Usuario no encontrado" } })
  }

  return res.json({ success: true, data: user })
})

export default router
