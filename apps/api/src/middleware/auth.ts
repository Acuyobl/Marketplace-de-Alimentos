import { Request, Response, NextFunction } from "express"
import { verifyToken, JwtPayload } from "../lib/jwt"

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload
    }
  }
}

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, error: { code: "UNAUTHORIZED", message: "Token requerido" } })
  }

  try {
    req.user = verifyToken(header.slice(7))
    next()
  } catch {
    return res.status(401).json({ success: false, error: { code: "INVALID_TOKEN", message: "Token inválido o expirado" } })
  }
}

export function authorize(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: { code: "UNAUTHORIZED", message: "No autenticado" } })
    }
    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, error: { code: "FORBIDDEN", message: "No tienes permiso" } })
    }
    next()
  }
}
