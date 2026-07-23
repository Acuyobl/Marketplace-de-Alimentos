"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { api } from "@/lib/api"

interface Order {
  id: string
  orderNumber: string
  status: string
  subtotal: number
  shippingCost: number
  total: number
  deliveryMethod: string
  deliveryAddress: string | null
  notes: string | null
  createdAt: string
  paidAt: string | null
  items: { id: string; productName: string; quantity: number; unitPrice: number; subtotal: number }[]
  payments: { id: string; method: string; status: string; amount: number }[]
}

const statusLabels: Record<string, string> = {
  pending: "Pendiente", confirmed: "Confirmado", processing: "Procesando",
  shipped: "Enviado", delivered: "Entregado", cancelled: "Cancelado", refunded: "Reembolsado",
}

export default function OrderDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem("token")) return void router.push("/login")
    api.orders.get(id as string).then((data) => setOrder(data as Order)).catch(() => router.push("/orders")).finally(() => setLoading(false))
  }, [id])

  async function cancel() {
    if (!confirm("¿Cancelar esta orden?")) return
    setCancelling(true)
    try {
      await api.orders.cancel(order!.id)
      setOrder({ ...order!, status: "cancelled" })
    } catch {}
    setCancelling(false)
  }

  if (loading) return <main className="p-8 text-center"><p className="text-gray-500">Cargando...</p></main>
  if (!order) return null

  return (
    <main className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary-700">{order.orderNumber}</h1>
          <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString("es-CR")}</p>
        </div>
        <p className={`text-lg font-bold ${order.status === "cancelled" ? "text-red-600" : order.status === "delivered" ? "text-green-600" : "text-yellow-600"}`}>
          {statusLabels[order.status]}
        </p>
      </div>

      <div className="border rounded p-4 space-y-2">
        <h2 className="font-semibold">Detalles de entrega</h2>
        <p className="text-sm">{order.deliveryMethod === "delivery" ? "Delivery" : "Retiro en bodega"}</p>
        {order.deliveryAddress && <p className="text-sm text-gray-600">{order.deliveryAddress}</p>}
        {order.notes && <p className="text-sm text-gray-600">Notas: {order.notes}</p>}
      </div>

      <div className="border rounded divide-y">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-3">
            <div>
              <p className="font-medium">{item.productName}</p>
              <p className="text-sm text-gray-500">x{item.quantity} @ ₡{item.unitPrice.toLocaleString()}</p>
            </div>
            <p className="font-semibold">₡{item.subtotal.toLocaleString()}</p>
          </div>
        ))}
      </div>

      <div className="space-y-1 text-right">
        <p className="text-sm text-gray-500">Subtotal: ₡{order.subtotal.toLocaleString()}</p>
        <p className="text-sm text-gray-500">Envío: ₡{order.shippingCost.toLocaleString()}</p>
        <p className="text-lg font-bold">Total: ₡{order.total.toLocaleString()}</p>
      </div>

      {order.payments?.length > 0 && (
        <div className="border rounded p-4">
          <h2 className="font-semibold mb-2">Pago</h2>
          <p className="text-sm">Método: {order.payments[0].method}</p>
          <p className="text-sm">Estado: {order.payments[0].status}</p>
        </div>
      )}

      {["pending", "confirmed"].includes(order.status) && (
        <button onClick={cancel} disabled={cancelling}
          className="w-full border border-red-500 text-red-600 rounded py-2 hover:bg-red-50 disabled:opacity-50">
          {cancelling ? "Cancelando..." : "Cancelar Orden"}
        </button>
      )}
    </main>
  )
}
