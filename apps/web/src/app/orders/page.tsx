"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type Order = { id: number; status: string; total: string; createdAt: string; deliveryMethod: string }

const statusBadge: Record<string, string> = {
  pending: "badge-yellow", confirmed: "badge-blue", preparing: "badge-blue",
  shipped: "badge-green", delivered: "badge-green", cancelled: "badge-red",
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    api.get("/api/orders").then(r => setOrders(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [router])

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-16"><div className="card p-8 animate-pulse space-y-4"><div className="bg-gray-200 rounded h-6 w-1/3" /><div className="bg-gray-200 rounded h-16" /><div className="bg-gray-200 rounded h-16" /></div></div>

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Mis órdenes</h1>
      {orders.length === 0 ? (
        <div className="card p-12 text-center">
          <svg className="mx-auto w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p className="mt-4 text-gray-500 text-lg">No tienes órdenes aún</p>
          <a href="/" className="mt-4 btn-primary inline-block">Ver productos</a>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(o => (
            <a key={o.id} href={`/orders/${o.id}`} className="card p-5 flex items-center justify-between group">
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">Orden #{o.id}</p>
                <p className="text-sm text-gray-400">{new Date(o.createdAt).toLocaleDateString("es-CR")} · {o.deliveryMethod === "delivery" ? "Delivery" : "Recoger"}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">₡{Number(o.total).toLocaleString("es-CR")}</p>
                <span className={statusBadge[o.status] || "badge"}>{o.status}</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
