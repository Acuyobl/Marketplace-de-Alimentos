"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"

type Order = { id: number; status: string; total: string; user: { name: string }; createdAt: string }

const STATUSES = ["pending", "confirmed", "preparing", "shipped", "delivered", "cancelled"]

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [filter, setFilter] = useState("")

  const fetch = () => { api.get(`/api/admin/orders${filter ? `?status=${filter}` : ""}`).then(r => setOrders(r.data)).catch(() => {}) }
  useEffect(() => { fetch() }, [filter])

  const updateStatus = async (id: number, status: string) => {
    await api.patch(`/api/admin/orders/${id}/status`, { status })
    fetch()
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-8">
        <a href="/admin" className="text-sm text-gray-400 hover:text-brand-600">Admin</a>
        <span className="text-sm text-gray-400">/</span>
        <h1 className="text-2xl font-bold text-gray-900">Órdenes</h1>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setFilter("")} className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${!filter ? "bg-brand-600 text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-brand-50"}`}>Todas</button>
        {STATUSES.map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${filter === s ? "bg-brand-600 text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-brand-50"}`}>{s}</button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {["#", "Cliente", "Total", "Estado", "Fecha", "Acción"].map(h => (
                <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map(o => (
              <tr key={o.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-3 font-medium text-gray-900">#{o.id}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{o.user.name}</td>
                <td className="px-4 py-3 font-medium">₡{Number(o.total).toLocaleString("es-CR")}</td>
                <td className="px-4 py-3"><span className="badge !px-2.5 !py-1 text-xs capitalize">{o.status}</span></td>
                <td className="px-4 py-3 text-sm text-gray-400">{new Date(o.createdAt).toLocaleDateString("es-CR")}</td>
                <td className="px-4 py-3">
                  <select
                    value={o.status}
                    onChange={e => updateStatus(o.id, e.target.value)}
                    className="text-sm border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-brand-200"
                  >
                    {STATUSES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <p className="text-center text-gray-400 py-8">No hay órdenes</p>}
      </div>
    </div>
  )
}
