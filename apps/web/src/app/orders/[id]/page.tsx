"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type Order = {
  id: number; status: string; total: string; deliveryMethod: string; address: string | null;
  createdAt: string; items: { id: number; quantity: number; price: string; product: { id: number; name: string } }[];
  payment: { status: string; method: string } | null
}

const statusBadge: Record<string, string> = {
  pending: "badge-yellow", confirmed: "badge-blue", preparing: "badge-blue",
  shipped: "badge-green", delivered: "badge-green", cancelled: "badge-red",
}

const statusSteps = ["pending", "confirmed", "preparing", "shipped", "delivered"]

export default function OrderDetail({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [cancelling, setCancelling] = useState(false)
  const [reviewForm, setReviewForm] = useState<{ productId: number; rating: number; title: string; comment: string } | null>(null)
  const [reviewing, setReviewing] = useState(false)

  const fetchOrder = () => api.get<any>(`/api/v1/orders/${params.id}`).then(r => setOrder(r)).catch(() => {})
  useEffect(() => { fetchOrder() }, [params.id])

  const cancelOrder = async () => {
    if (!confirm("¿Cancelar esta orden?")) return
    setCancelling(true)
    try {
      await api.patch(`/api/v1/orders/${params.id}/cancel`)
      fetchOrder()
    } finally { setCancelling(false) }
  }

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!reviewForm) return
    setReviewing(true)
    try {
      await api.post("/api/v1/reviews", { orderId: params.id, ...reviewForm })
      setReviewForm(null)
    } finally { setReviewing(false) }
  }

  if (!order) return <div className="max-w-3xl mx-auto px-4 py-16"><div className="card p-8 animate-pulse space-y-4"><div className="bg-gray-200 rounded h-6 w-1/3" /><div className="bg-gray-200 rounded h-4 w-2/3" /></div></div>

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="text-sm text-gray-400 mb-6">
        <a href="/orders" className="hover:text-brand-600">Órdenes</a>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">Orden #{order.id}</span>
      </nav>

      <div className="card p-6 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Orden #{order.id}</h1>
            <p className="text-sm text-gray-400 mt-1">{new Date(order.createdAt).toLocaleDateString("es-CR", { dateStyle: "full" })}</p>
          </div>
          <span className={statusBadge[order.status] + " text-sm !px-3 !py-1"}>{order.status}</span>
        </div>
        <div className="mt-6 flex items-center gap-1">
          {statusSteps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                statusSteps.indexOf(order.status) >= i ? "bg-brand-600 text-white" : "bg-gray-200 text-gray-400"
              }`}>{i + 1}</div>
              {i < statusSteps.length - 1 && (
                <div className={`w-12 sm:w-16 h-1 ${statusSteps.indexOf(order.status) > i ? "bg-brand-600" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 mb-2">Entrega</h3>
          <p className="text-sm text-gray-500 capitalize">{order.deliveryMethod === "delivery" ? "Delivery" : "Recoger"}</p>
          {order.address && <p className="text-sm text-gray-500">{order.address}</p>}
        </div>
        {order.payment && (
          <div className="card p-5">
            <h3 className="font-semibold text-gray-900 mb-2">Pago</h3>
            <p className="text-sm text-gray-500">{order.payment.method}</p>
            <span className={order.payment.status === "completed" ? "badge-green" : "badge-yellow"}>{order.payment.status}</span>
          </div>
        )}
      </div>

      <div className="card p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Productos</h2>
        <div className="divide-y divide-gray-100">
          {order.items.map(item => (
            <div key={item.id} className="py-3 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{item.product.name}</p>
                <p className="text-sm text-gray-400">Cant: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">₡{Number(item.price).toLocaleString("es-CR")}</p>
                {order.status === "delivered" && (
                  <button onClick={() => setReviewForm({ productId: item.product.id, rating: 5, title: "", comment: "" })} className="text-xs text-brand-600 hover:text-brand-800 font-medium mt-1">
                    Reseñar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-200 pt-4 flex justify-between">
          <span className="font-semibold text-gray-900">Total</span>
          <span className="font-bold text-xl text-brand-600">₡{Number(order.total).toLocaleString("es-CR")}</span>
        </div>
      </div>

      {reviewForm && (
        <form onSubmit={submitReview} className="card p-6 mb-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Reseñar producto</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Calificación</label>
            <div className="flex gap-1 text-2xl">
              {[1,2,3,4,5].map(s => (
                <button key={s} type="button" onClick={() => setReviewForm({ ...reviewForm, rating: s })}
                  className={s <= reviewForm.rating ? "text-yellow-500" : "text-gray-300 hover:text-yellow-400 transition-colors"}>★</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Título (opcional)</label>
            <input className="input" value={reviewForm.title} onChange={e => setReviewForm({ ...reviewForm, title: e.target.value })} placeholder="Ej: Excelente calidad" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Comentario (opcional)</label>
            <textarea className="input" rows={3} value={reviewForm.comment} onChange={e => setReviewForm({ ...reviewForm, comment: e.target.value })} placeholder="Cuenta tu experiencia..." />
          </div>
          <div className="flex gap-3">
            <button className="btn-primary" disabled={reviewing}>{reviewing ? "Enviando..." : "Enviar reseña"}</button>
            <button type="button" onClick={() => setReviewForm(null)} className="btn-secondary">Cancelar</button>
          </div>
        </form>
      )}

      {["pending", "confirmed"].includes(order.status) && (
        <button onClick={cancelOrder} disabled={cancelling} className="btn-danger flex items-center gap-2">
          {cancelling ? "Cancelando..." : "Cancelar orden"}
        </button>
      )}
    </div>
  )
}
