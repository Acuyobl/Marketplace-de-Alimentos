export type UserRole = "cliente" | "proveedor" | "admin"
export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded"
export type PaymentMethod = "card" | "sinpe_movil" | "paypal" | "transfer" | "cash"
export type SubscriptionPlan = "free" | "basic" | "pro" | "enterprise"

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: Array<{ field: string; message: string }>
  }
  meta?: {
    page: number
    perPage: number
    total: number
    totalPages: number
  }
}
