"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type Order = { id: number; status: string; total: string; quantity: number; user: { name: string }; product: { name: string }; createdAt: string }

export default function SupplierOrders() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    api.get("/api/supplier/orders").then(r => setOrders(r.data)).catch(() => {})
  }, [router])

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-8">
        <a href="/supplier" className="text-sm text-gray-400 hover:text-brand-600">Dashboard</a>
        <span className="text-sm text-gray-400">/</span>
        <h1 className="text-2xl font-bold text-gray-900">Pedidos recibidos</h1>
      </div>

      {orders.length === 0 ? (
        <div className="card p-12 text-center">
          <svg className="mx-auto w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p className="mt-4 text-gray-500 text-lg">No tienes pedidos aún</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(o => (
            <a key={o.id} href={`/orders/${o.id}`} className="card p-5 flex items-center justify-between group">
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                  {o.product.name} × {o.quantity}
                </p>
                <p className="text-sm text-gray-400">Cliente: {o.user.name} · {new Date(o.createdAt).toLocaleDateString("es-CR")}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">₡{Number(o.total).toLocaleString("es-CR")}</p>
                <span className="badge text-xs capitalize">{o.status}</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
