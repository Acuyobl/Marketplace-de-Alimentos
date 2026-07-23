"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

export default function Checkout() {
  const router = useRouter()
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [ordering, setOrdering] = useState(false)
  const [deliveryMethod, setDeliveryMethod] = useState("delivery")
  const [address, setAddress] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    api.get("/api/cart").then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [router])

  const total = items.reduce((s: number, i: any) => s + Number(i.product.price) * i.quantity, 0)

  const placeOrder = async () => {
    setOrdering(true)
    setError("")
    try {
      const { data } = await api.post("/api/orders", { deliveryMethod, address })
      router.push(`/orders/${data.id}`)
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al crear la orden")
    } finally {
      setOrdering(false)
    }
  }

  if (loading) return <div className="max-w-2xl mx-auto px-4 py-16"><div className="card p-8 animate-pulse space-y-4"><div className="bg-gray-200 rounded h-6 w-1/3" /><div className="bg-gray-200 rounded h-20" /><div className="bg-gray-200 rounded h-20" /></div></div>

  if (items.length === 0) return router.push("/cart")

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Finalizar compra</h1>

      <div className="space-y-4 mb-8">
        {items.map((item: any) => (
          <div key={item.id} className="card p-4 flex items-center gap-4">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl w-16 h-16 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-medium text-gray-900">{item.product.name}</p>
              <p className="text-sm text-gray-400">Cantidad: {item.quantity}</p>
            </div>
            <p className="font-semibold">₡{(Number(item.product.price) * item.quantity).toLocaleString("es-CR")}</p>
          </div>
        ))}
      </div>

      <div className="card p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Método de entrega</h2>
        <div className="space-y-3">
          <label className="flex items-center gap-3 p-3 rounded-xl border-2 has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 transition-all cursor-pointer">
            <input type="radio" name="delivery" value="delivery" checked={deliveryMethod === "delivery"} onChange={() => setDeliveryMethod("delivery")} className="accent-brand-600" />
            <div><p className="font-medium text-gray-900">Delivery</p><p className="text-sm text-gray-400">Recibir en tu dirección</p></div>
          </label>
          <label className="flex items-center gap-3 p-3 rounded-xl border-2 has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 transition-all cursor-pointer">
            <input type="radio" name="delivery" value="pickup" checked={deliveryMethod === "pickup"} onChange={() => setDeliveryMethod("pickup")} className="accent-brand-600" />
            <div><p className="font-medium text-gray-900">Recoger</p><p className="text-sm text-gray-400">Pasar por el local del proveedor</p></div>
          </label>
        </div>
        {deliveryMethod === "delivery" && (
          <input className="input mt-4" placeholder="Dirección de entrega" value={address} onChange={e => setAddress(e.target.value)} />
        )}
      </div>

      <div className="card p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="font-semibold text-gray-900">Total</span>
          <span className="text-2xl font-bold text-brand-600">₡{total.toLocaleString("es-CR")}</span>
        </div>
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
        <button onClick={placeOrder} disabled={ordering} className="btn-primary w-full flex items-center justify-center gap-2">
          {ordering ? "Procesando..." : "Confirmar orden"}
        </button>
      </div>
    </div>
  )
}
