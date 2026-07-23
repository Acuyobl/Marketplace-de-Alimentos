"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface DashData {
  supplier: { isVerified: boolean; subscriptionPlan: string; avgRating: number; commissionRate: number }
  stats: { totalProducts: number; totalOrders: number; totalRevenue: number }
  recentOrders: { id: string; product: { name: string }; order: { orderNumber: string; status: string; createdAt: string; user: { name: string } } }[]
}

export default function SupplierPage() {
  const router = useRouter()
  const [data, setData] = useState<DashData | null>(null)
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null

  useEffect(() => {
    if (!localStorage.getItem("token")) return void router.push("/login")
    fetch("http://localhost:4000/api/v1/supplier/dashboard", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then((d) => { if (!d.success) router.push("/"); else setData(d.data) }).catch(() => {})
  }, [])

  if (!data) return <main className="p-8 text-center"><p className="text-gray-500">Cargando...</p></main>

  return (
    <main className="max-w-4xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-primary-700">Dashboard Proveedor</h1>
      <div className="border rounded p-4 bg-white">
        <p>Verificado: {data.supplier.isVerified ? "✅" : "❌"} · Plan: {data.supplier.subscriptionPlan} · Rating: {Number(data.supplier.avgRating).toFixed(1)}</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="border rounded p-4 bg-white"><p className="text-sm text-gray-500">Productos</p><p className="text-2xl font-bold">{data.stats.totalProducts}</p></div>
        <div className="border rounded p-4 bg-white"><p className="text-sm text-gray-500">Pedidos recibidos</p><p className="text-2xl font-bold">{data.stats.totalOrders}</p></div>
        <div className="border rounded p-4 bg-white"><p className="text-sm text-gray-500">Ingresos</p><p className="text-2xl font-bold">₡{Number(data.stats.totalRevenue).toLocaleString()}</p></div>
      </div>
      <div className="flex gap-4">
        <a href="/supplier/products" className="flex-1 border rounded p-4 bg-white text-center hover:shadow-md">Mis Productos</a>
        <a href="/supplier/orders" className="flex-1 border rounded p-4 bg-white text-center hover:shadow-md">Pedidos Recibidos</a>
      </div>
      <div className="border rounded bg-white p-4">
        <h2 className="font-semibold mb-2">Últimos pedidos</h2>
        {data.recentOrders.map((o) => (
          <div key={o.id} className="flex justify-between py-1 text-sm border-b last:border-0">
            <span>{o.order.orderNumber} - {o.product.name}</span>
            <span>{o.order.user?.name}</span>
          </div>
        ))}
      </div>
    </main>
  )
}
