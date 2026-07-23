const API = "http://localhost:4000/api/v1"

function authHeaders(): HeadersInit {
  if (typeof window === "undefined") return {}
  const token = localStorage.getItem("token")
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...authHeaders(), ...options.headers },
  })
  const json = await res.json()
  if (!json.success) throw new Error(json.error?.message || "Error de red")
  return json.data
}

export const api = {
  auth: {
    login: (email: string, password: string) =>
      request<{ token: string; user: { id: string; name: string; email: string; role: string } }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    register: (data: { email: string; password: string; name: string; role: string }) =>
      request<{ token: string; user: { id: string; name: string; email: string; role: string } }>("/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    me: () => request<{ id: string; name: string; email: string; role: string }>("/auth/me"),
  },
  products: {
    list: (params?: Record<string, string>) => {
      const qs = params ? "?" + new URLSearchParams(params).toString() : ""
      return request<unknown[]>(`/products${qs}`)
    },
    get: (slug: string) => request<unknown>(`/products/${slug}`),
  },
  categories: {
    list: () => request<unknown[]>("/categories"),
  },
  cart: {
    get: () => request<{ id: string; items: unknown[]; subtotal: number }>("/cart"),
    add: (productId: string, quantity?: number) =>
      request<unknown>("/cart/items", { method: "POST", body: JSON.stringify({ productId, quantity }) }),
    updateQty: (itemId: string, quantity: number) =>
      request<unknown>(`/cart/items/${itemId}`, { method: "PATCH", body: JSON.stringify({ quantity }) }),
    remove: (itemId: string) =>
      request<null>(`/cart/items/${itemId}`, { method: "DELETE" }),
    clear: () => request<null>("/cart", { method: "DELETE" }),
  },
  orders: {
    list: () => request<unknown[]>("/orders"),
    get: (id: string) => request<unknown>(`/orders/${id}`),
    create: (data: { deliveryMethod: string; deliveryAddress?: string; notes?: string; scheduledDate?: string }) =>
      request<unknown>("/orders", { method: "POST", body: JSON.stringify(data) }),
    cancel: (id: string, reason?: string) =>
      request<null>(`/orders/${id}/cancel`, { method: "PATCH", body: JSON.stringify({ reason }) }),
  },
  payments: {
    createIntent: (orderId: string, method: string) =>
      request<{ paymentId: string; amount: number; method: string; status: string }>("/payments/create-intent", {
        method: "POST",
        body: JSON.stringify({ orderId, method }),
      }),
    confirm: (paymentId: string) =>
      request<unknown>("/payments/confirm", { method: "POST", body: JSON.stringify({ paymentId }) }),
  },
}
