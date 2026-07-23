"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface OrderItem {
  id: string; product: { name: string; slug: string }; order: { orderNumber: string; status: string; createdAt: string; user: { name: string } }
  quantity: number; unitPrice: number; subtotal: number
}

export default function SupplierOrdersPage() {
  const router = useRouter()
  const [items, setItems] = useState<OrderItem[]>([])
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null

  useEffect(() => {
    if (!localStorage.getItem("token")) return void router.push("/login")
    fetch("http://localhost:4000/api/v1/supplier/orders", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then((d) => { if (d.success) setItems(d.data) }).catch(() => {})
  }, [])

  return (
    <main className="max-w-4xl mx-auto p-4 space-y-4">
      <a href="/supplier" className="text-sm text-primary-600">&larr; Dashboard</a>
      <h1 className="text-2xl font-bold text-primary-700">Pedidos Recibidos</h1>
      {items.length === 0 ? <p className="text-gray-500">No hay pedidos aún.</p> : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="border rounded p-3 bg-white flex items-center justify-between">
              <div>
                <p className="font-medium">{item.product.name}</p>
                <p className="text-sm text-gray-500">{item.order.orderNumber} · {item.order.user?.name} · x{item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">₡{item.subtotal.toLocaleString()}</p>
                <p className={`text-sm ${item.order.status === "cancelled" ? "text-red-600" : item.order.status === "delivered" ? "text-green-600" : "text-yellow-600"}`}>
                  {item.order.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
