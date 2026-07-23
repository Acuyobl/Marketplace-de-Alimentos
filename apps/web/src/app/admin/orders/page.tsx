"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface Order { id: string; orderNumber: string; status: string; total: number; createdAt: string; user: { name: string; email: string }; _count: { items: number } }

const statuses = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"]

export default function AdminOrdersPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [filter, setFilter] = useState("")

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null

  function load() {
    if (!token) return
    const url = filter ? `http://localhost:4000/api/v1/admin/orders?status=${filter}` : "http://localhost:4000/api/v1/admin/orders"
    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then((d) => { if (d.success) setOrders(d.data) }).catch(() => {})
  }

  useEffect(() => { if (!localStorage.getItem("token")) router.push("/login"); else load() }, [filter])

  async function updateStatus(id: string, status: string) {
    await fetch(`http://localhost:4000/api/v1/admin/orders/${id}/status`, {
      method: "PATCH", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    })
    load()
  }

  return (
    <main className="max-w-5xl mx-auto p-4 space-y-4">
      <a href="/admin" className="text-sm text-primary-600">&larr; Volver al panel</a>
      <h1 className="text-2xl font-bold text-primary-700">Órdenes</h1>
      <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border rounded px-3 py-2">
        <option value="">Todas</option>
        {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      <div className="space-y-2">
        {orders.map((o) => (
          <div key={o.id} className="border rounded p-3 bg-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{o.orderNumber}</p>
                <p className="text-sm text-gray-500">{o.user?.name} · ₡{o.total.toLocaleString()} · {o._count.items} items</p>
              </div>
              <p className={`font-medium text-sm ${o.status === "cancelled" ? "text-red-600" : o.status === "delivered" ? "text-green-600" : "text-yellow-600"}`}>{o.status}</p>
            </div>
            <div className="flex gap-2 mt-2">
              {statuses.filter((s) => s !== o.status).map((s) => (
                <button key={s} onClick={() => updateStatus(o.id, s)}
                  className="text-xs px-2 py-1 border rounded hover:bg-gray-100">{s}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
