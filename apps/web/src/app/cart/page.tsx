"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"

interface CartItem {
  id: string
  quantity: number
  unitPrice: number
  product: { id: string; name: string; slug: string; price: number; stock: number; images: { url: string }[] }
}

export default function CartPage() {
  const router = useRouter()
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    try {
      const cart = await api.cart.get()
      setItems((cart as { items: CartItem[] }).items || [])
    } catch {
      setItems([])
    }
    setLoading(false)
  }

  useEffect(() => { if (!localStorage.getItem("token")) router.push("/login"); else load() }, [])

  async function updateQty(itemId: string, qty: number) {
    if (qty < 1) return
    await api.cart.updateQty(itemId, qty)
    load()
  }

  async function remove(itemId: string) {
    await api.cart.remove(itemId)
    load()
  }

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0)

  if (loading) return <main className="p-8 text-center"><p className="text-gray-500">Cargando...</p></main>

  return (
    <main className="max-w-3xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold text-primary-700">Carrito de Compras</h1>
      {items.length === 0 ? (
        <p className="text-gray-500">El carrito está vacío. <a href="/" className="text-primary-600 underline">Ver productos</a></p>
      ) : (
        <>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 border rounded p-3">
                <div className="flex-1">
                  <p className="font-semibold">{item.product.name}</p>
                  <p className="text-sm text-gray-500">₡{item.unitPrice.toLocaleString()} / und</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQty(item.id, item.quantity - 1)}
                    className="px-2 py-1 border rounded hover:bg-gray-100">-</button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, item.quantity + 1)}
                    className="px-2 py-1 border rounded hover:bg-gray-100">+</button>
                </div>
                <p className="w-24 text-right font-semibold">₡{(item.unitPrice * item.quantity).toLocaleString()}</p>
                <button onClick={() => remove(item.id)} className="text-red-500 hover:text-red-700 text-sm">Eliminar</button>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t pt-4">
            <p className="text-xl font-bold">Total: ₡{subtotal.toLocaleString()}</p>
            <button onClick={() => router.push("/checkout")}
              className="bg-primary-600 text-white px-6 py-2 rounded hover:bg-primary-700">
              Ir al Checkout
            </button>
          </div>
        </>
      )}
    </main>
  )
}
