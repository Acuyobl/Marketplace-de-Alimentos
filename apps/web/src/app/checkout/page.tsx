"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type Zone = { id: string; name: string; baseRate: number; ratePerKm: number; minOrderForFree: number; estimatedDays: number }
type CartItem = { product: { id: number; name: string; price: number; supplier?: { id: string } } }

export default function Checkout() {
  const router = useRouter()
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [ordering, setOrdering] = useState(false)
  const [deliveryMethod, setDeliveryMethod] = useState("delivery")
  const [address, setAddress] = useState("")
  const [error, setError] = useState("")

  const [zones, setZones] = useState<Zone[]>([])
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null)
  const [shippingCost, setShippingCost] = useState(0)
  const [zonesLoading, setZonesLoading] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    api.get("/api/v1/cart").then(r => setItems(r.items)).catch(() => {}).finally(() => setLoading(false))
  }, [router])

  useEffect(() => {
    if (deliveryMethod !== "delivery" || items.length === 0) return
    const supplierId = items[0]?.product?.supplier?.id
    if (!supplierId) return
    setZonesLoading(true)
    api.get(`/api/v1/delivery/zones/${supplierId}`).then(setZones).catch(() => {}).finally(() => setZonesLoading(false))
  }, [deliveryMethod, items])

  useEffect(() => {
    if (!selectedZone) { setShippingCost(0); return }
    const subtotal = items.reduce((s, i) => s + Number(i.product.price), 0)
    api.post("/api/v1/delivery/calculate", { zoneId: selectedZone.id, items: items.map(i => ({ price: i.product.price, quantity: 1 })) })
      .then(r => setShippingCost(r.shippingCost)).catch(() => {})
  }, [selectedZone, items])

  const subtotal = items.reduce((s: number, i: any) => s + Number(i.product.price) * Number(i.quantity || 1), 0)
  const total = subtotal + shippingCost

  const placeOrder = async () => {
    setOrdering(true)
    setError("")
    try {
      const data = await api.post<any>("/api/v1/orders", {
        deliveryMethod,
        deliveryAddress: address,
        deliveryZoneId: selectedZone?.id,
        shippingCost,
      })
      router.push(`/orders/${data.id}`)
    } catch (err: any) {
      setError(err.message || "Error al crear la orden")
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
          <div className="mt-4 space-y-4">
            <input className="input" placeholder="Dirección de entrega" value={address} onChange={e => setAddress(e.target.value)} />
            {zonesLoading ? (
              <p className="text-sm text-gray-400">Cargando zonas de entrega...</p>
            ) : zones.length > 0 ? (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Zona de entrega</label>
                <select className="input" value={selectedZone?.id || ""} onChange={e => {
                  const zone = zones.find(z => z.id === e.target.value)
                  setSelectedZone(zone || null)
                }}>
                  <option value="">Seleccionar zona</option>
                  {zones.map(z => (
                    <option key={z.id} value={z.id}>
                      {z.name} — ₡{z.baseRate.toLocaleString("es-CR")} (gratis desde ₡{z.minOrderForFree.toLocaleString("es-CR")})
                    </option>
                  ))}
                </select>
                {selectedZone && (
                  <div className="mt-2 text-sm space-y-1">
                    {shippingCost === 0 ? (
                      <p className="text-green-600 font-medium">Envío gratis</p>
                    ) : (
                      <>
                        <p className="text-gray-500">Costo de envío: ₡{shippingCost.toLocaleString("es-CR")}</p>
                        {subtotal < selectedZone.minOrderForFree && (
                          <p className="text-gray-400">Agrega ₡{(selectedZone.minOrderForFree - subtotal).toLocaleString("es-CR")} más para envío gratis</p>
                        )}
                      </>
                    )}
                    <p className="text-gray-400">Entrega estimada: {selectedZone.estimatedDays} día(s)</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-400">El proveedor aún no ha configurado zonas de entrega</p>
            )}
          </div>
        )}
      </div>

      <div className="card p-6">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Subtotal</span>
            <span>₡{subtotal.toLocaleString("es-CR")}</span>
          </div>
          {deliveryMethod === "delivery" && (
            <div className="flex justify-between text-sm text-gray-500">
              <span>Envío</span>
              <span>{shippingCost > 0 ? `₡${shippingCost.toLocaleString("es-CR")}` : "Gratis"}</span>
            </div>
          )}
          <div className="border-t pt-2 flex justify-between items-center">
            <span className="font-semibold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-brand-600">₡{total.toLocaleString("es-CR")}</span>
          </div>
        </div>
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
        <button onClick={placeOrder} disabled={ordering} className="btn-primary w-full flex items-center justify-center gap-2">
          {ordering ? "Procesando..." : "Confirmar orden"}
        </button>
      </div>
    </div>
  )
}
