"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"

export default function CheckoutPage() {
  const router = useRouter()
  const [form, setForm] = useState({ deliveryMethod: "pickup", deliveryAddress: "", notes: "" })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const order = await api.orders.create(form) as { id: string }
      const payment = await api.payments.createIntent(order.id, "sinpe_movil") as { paymentId: string }
      await api.payments.confirm(payment.paymentId)
      router.push(`/orders/${order.id}`)
    } catch (err) {
      setError((err as Error).message)
    }
    setLoading(false)
  }

  return (
    <main className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold text-primary-700 mb-4">Checkout</h1>
      {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Método de entrega</label>
          <select value={form.deliveryMethod} onChange={(e) => setForm({ ...form, deliveryMethod: e.target.value })}
            className="w-full border rounded px-3 py-2">
            <option value="pickup">Retiro en bodega</option>
            <option value="delivery">Delivery (cargo 8%)</option>
          </select>
        </div>
        {form.deliveryMethod === "delivery" && (
          <div>
            <label className="block text-sm font-medium mb-1">Dirección de entrega</label>
            <textarea value={form.deliveryAddress} onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
              className="w-full border rounded px-3 py-2" rows={3} required />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium mb-1">Notas</label>
          <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="w-full border rounded px-3 py-2" rows={2} />
        </div>
        <button type="submit" disabled={loading}
          className="w-full bg-primary-600 text-white rounded py-3 hover:bg-primary-700 disabled:opacity-50">
          {loading ? "Procesando..." : "Confirmar Pedido"}
        </button>
      </form>
    </main>
  )
}
