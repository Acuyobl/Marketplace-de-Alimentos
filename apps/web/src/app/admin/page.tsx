"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"

interface SalesReport {
  totalOrders: number
  totalRevenue: number
  ordersByStatus: { status: string; _count: number }[]
  recentOrders: { orderNumber: string; total: number; status: string; createdAt: string; user: { name: string } }[]
}

export default function AdminPage() {
  const router = useRouter()
  const [report, setReport] = useState<SalesReport | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return void router.push("/login")
    fetch("http://localhost:4000/api/v1/admin/reports/sales", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then((d) => { if (!d.success) router.push("/"); else setReport(d.data) }).catch(() => {})
  }, [])

  if (!report) return <main className="p-8 text-center"><p className="text-gray-500">Cargando...</p></main>

  return (
    <main className="max-w-5xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-primary-700">Panel de Administración</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="border rounded p-4 bg-white"><p className="text-sm text-gray-500">Órdenes totales</p><p className="text-2xl font-bold">{report.totalOrders}</p></div>
        <div className="border rounded p-4 bg-white"><p className="text-sm text-gray-500">Ingresos totales</p><p className="text-2xl font-bold">₡{Number(report.totalRevenue).toLocaleString()}</p></div>
        <div className="border rounded p-4 bg-white"><p className="text-sm text-gray-500">Por estado</p>{report.ordersByStatus?.map((s) => <p key={s.status} className="text-sm">{s.status}: {s._count}</p>)}</div>
      </div>

      <div className="flex gap-4">
        <a href="/admin/users" className="flex-1 border rounded p-4 bg-white text-center hover:shadow-md">Usuarios</a>
        <a href="/admin/products" className="flex-1 border rounded p-4 bg-white text-center hover:shadow-md">Productos</a>
        <a href="/admin/orders" className="flex-1 border rounded p-4 bg-white text-center hover:shadow-md">Órdenes</a>
      </div>

      <div className="border rounded bg-white p-4">
        <h2 className="font-semibold mb-2">Últimas órdenes</h2>
        {report.recentOrders?.map((o) => (
          <div key={o.orderNumber} className="flex justify-between py-1 text-sm border-b last:border-0">
            <span>{o.orderNumber} - {o.user?.name}</span>
            <span className={o.status === "cancelled" ? "text-red-600" : "text-green-600"}>{o.status}</span>
          </div>
        ))}
      </div>
    </main>
  )
}
