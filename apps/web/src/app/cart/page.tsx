"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type CartItem = {
  id: number; quantity: number; product: { id: number; name: string; price: number; stock: number; unit: string; images: { url: string }[] }
}

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    api.get("/api/v1/cart").then(r => setItems(r.items)).catch(() => {}).finally(() => setLoading(false))
  }, [router])

  const updateQty = async (productId: number, quantity: number) => {
    const item = items.find(i => i.product.id === productId)
    if (!item) return
    if (quantity < 1) return removeItem(productId)
    await api.patch(`/api/v1/cart/items/${item.id}`, { quantity })
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, quantity } : i))
  }

  const removeItem = async (productId: number) => {
    const item = items.find(i => i.product.id === productId)
    if (!item) return
    await api.delete(`/api/v1/cart/items/${item.id}`)
    setItems(prev => prev.filter(i => i.id !== item.id))
  }

  const total = items.reduce((s, i) => s + Number(i.product.price) * i.quantity, 0)

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-16"><div className="card p-8 animate-pulse"><div className="bg-gray-200 rounded h-6 w-1/3 mb-4" /><div className="bg-gray-200 rounded h-20 mb-2" /><div className="bg-gray-200 rounded h-20" /></div></div>

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Carrito de compras</h1>

      {items.length === 0 ? (
        <div className="card p-12 text-center">
          <svg className="mx-auto w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
          </svg>
          <p className="mt-4 text-gray-500 text-lg">Tu carrito está vacío</p>
          <a href="/" className="mt-4 btn-primary inline-block">Ver productos</a>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {items.map(item => (
              <div key={item.id} className="card p-4 flex items-center gap-4">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl w-20 h-20 flex-shrink-0 flex items-center justify-center overflow-hidden">
                  {item.product.images?.[0] ? (
                    <img src={item.product.images[0].url} alt={item.product.name} className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{item.product.name}</h3>
                  <p className="text-sm text-gray-400">₡{Number(item.product.price).toLocaleString("es-CR")} /{item.product.unit}</p>
                </div>
                <div className="flex items-center border-2 border-gray-200 rounded-xl">
                  <button onClick={() => updateQty(item.product.id, item.quantity - 1)} className="px-3 py-1.5 text-gray-500 hover:text-brand-600">−</button>
                  <span className="px-3 py-1.5 font-medium min-w-[2.5rem] text-center">{item.quantity}</span>
                  <button onClick={() => item.quantity < item.product.stock && updateQty(item.product.id, item.quantity + 1)} className="px-3 py-1.5 text-gray-500 hover:text-brand-600">+</button>
                </div>
                <div className="text-right min-w-[6rem]">
                  <p className="font-bold text-gray-900">₡{(Number(item.product.price) * item.quantity).toLocaleString("es-CR")}</p>
                  <button onClick={() => removeItem(item.product.id)} className="text-xs text-red-500 hover:text-red-700 mt-1">Eliminar</button>
                </div>
              </div>
            ))}
          </div>

          <div className="card mt-6 p-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-brand-600">₡{total.toLocaleString("es-CR")}</span>
            </div>
            <button onClick={() => router.push("/checkout")} className="mt-4 btn-primary w-full text-center block">
              Proceder al pago
            </button>
          </div>
        </>
      )}
    </div>
  )
}
