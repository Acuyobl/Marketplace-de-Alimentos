const API = "http://localhost:4000"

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
  if (!json.success) throw new Error(json.error?.message || json.error || `Error ${res.status}`)
  return json.data as T
}

const g = {
  get: <T = any>(path: string) => request<T>(path),
  post: <T = any>(path: string, body?: any) => request<T>(path, { method: "POST", body: body ? JSON.stringify(body) : undefined }),
  put: <T = any>(path: string, body?: any) => request<T>(path, { method: "PUT", body: body ? JSON.stringify(body) : undefined }),
  patch: <T = any>(path: string, body?: any) => request<T>(path, { method: "PATCH", body: body ? JSON.stringify(body) : undefined }),
  delete: <T = any>(path: string) => request<T>(path, { method: "DELETE" }),
}

export const api = {
  ...g,
  auth: {
    login: (email: string, password: string) =>
      request<{ token: string; user: { id: string; name: string; email: string; role: string } }>("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    register: (data: { email: string; password: string; name: string; role: string }) =>
      request<{ token: string; user: { id: string; name: string; email: string; role: string } }>("/api/v1/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    me: () => request<{ id: string; name: string; email: string; role: string }>("/api/v1/auth/me"),
  },
  products: {
    list: (params?: Record<string, string>) => {
      const qs = params ? "?" + new URLSearchParams(params).toString() : ""
      return request<any[]>(`/api/v1/products${qs}`)
    },
    get: (slug: string) => request<any>(`/api/v1/products/${slug}`),
  },
  categories: {
    list: () => request<any[]>("/api/v1/categories"),
  },
  cart: {
    get: () => request<{ id: string; items: unknown[]; subtotal: number }>("/api/v1/cart"),
    add: (productId: string, quantity?: number) =>
      request<unknown>("/api/v1/cart/items", { method: "POST", body: JSON.stringify({ productId, quantity }) }),
    updateQty: (itemId: string, quantity: number) =>
      request<unknown>(`/api/v1/cart/items/${itemId}`, { method: "PATCH", body: JSON.stringify({ quantity }) }),
    remove: (itemId: string) =>
      request<null>(`/api/v1/cart/items/${itemId}`, { method: "DELETE" }),
    clear: () => request<null>("/api/v1/cart", { method: "DELETE" }),
  },
  orders: {
    list: () => request<any[]>("/api/v1/orders"),
    get: (id: string) => request<any>(`/api/v1/orders/${id}`),
    create: (data: { deliveryMethod: string; deliveryAddress?: string; notes?: string; scheduledDate?: string }) =>
      request<any>("/api/v1/orders", { method: "POST", body: JSON.stringify(data) }),
    cancel: (id: string, reason?: string) =>
      request<null>(`/api/v1/orders/${id}/cancel`, { method: "PATCH", body: JSON.stringify({ reason }) }),
  },
  payments: {
    createIntent: (orderId: string, method: string) =>
      request<{ paymentId: string; amount: number; method: string; status: string }>("/api/v1/payments/create-intent", {
        method: "POST",
        body: JSON.stringify({ orderId, method }),
      }),
    confirm: (paymentId: string) =>
      request<unknown>("/api/v1/payments/confirm", { method: "POST", body: JSON.stringify({ paymentId }) }),
  },
}
