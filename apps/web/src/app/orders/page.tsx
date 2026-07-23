"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"

interface Order {
  id: string
  orderNumber: string
  status: string
  total: number
  deliveryMethod: string
  createdAt: string
  _count: { items: number }
}

const statusLabels: Record<string, string> = {
  pending: "Pendiente", confirmed: "Confirmado", processing: "Procesando",
  shipped: "Enviado", delivered: "Entregado", cancelled: "Cancelado", refunded: "Reembolsado",
}

export default function OrdersPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!localStorage.getItem("token")) return void router.push("/login")
    api.orders.list().then((data) => setOrders(data as Order[])).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <main className="p-8 text-center"><p className="text-gray-500">Cargando...</p></main>

  return (
    <main className="max-w-3xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold text-primary-700">Mis Órdenes</h1>
      {orders.length === 0 ? (
        <p className="text-gray-500">No tienes órdenes. <a href="/" className="text-primary-600 underline">Ver productos</a></p>
      ) : (
        <div className="space-y-2">
          {orders.map((order) => (
            <div key={order.id} onClick={() => router.push(`/orders/${order.id}`)}
              className="flex items-center justify-between border rounded p-3 cursor-pointer hover:bg-gray-50">
              <div>
                <p className="font-semibold">{order.orderNumber}</p>
                <p className="text-sm text-gray-500">{order._count.items} items · {order.deliveryMethod === "delivery" ? "Delivery" : "Retiro"}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">₡{order.total.toLocaleString()}</p>
                <p className={`text-sm font-medium ${order.status === "cancelled" ? "text-red-600" : order.status === "delivered" ? "text-green-600" : "text-yellow-600"}`}>
                  {statusLabels[order.status] || order.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
