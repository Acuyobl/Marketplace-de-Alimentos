"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"

export default function Admin() {
  const [reports, setReports] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return
    api.get("/api/admin/reports/sales").then(r => setReports(r.data)).catch(() => {})
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold">A</div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Panel Administrativo</h1>
          <p className="text-sm text-gray-400">Gestión del marketplace</p>
        </div>
      </div>

      {reports && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Ventas totales", value: `₡${Number(reports.totalSales).toLocaleString("es-CR")}`, color: "from-brand-500 to-brand-600" },
            { label: "Órdenes", value: reports.totalOrders, color: "from-blue-500 to-blue-600" },
            { label: "Usuarios", value: reports.totalUsers, color: "from-purple-500 to-purple-600" },
            { label: "Proveedores", value: reports.totalSuppliers, color: "from-warm-500 to-warm-600" },
          ].map(s => (
            <div key={s.label} className={`card p-5 bg-gradient-to-br ${s.color} text-white`}>
              <p className="text-sm opacity-90">{s.label}</p>
              <p className="text-2xl font-bold mt-1">{s.value}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { href: "/admin/users", label: "Usuarios", desc: "Gestionar usuarios y roles", color: "border-l-brand-500" },
          { href: "/admin/products", label: "Productos", desc: "Administrar catálogo", color: "border-l-brand-600" },
          { href: "/admin/orders", label: "Órdenes", desc: "Ver y actualizar órdenes", color: "border-l-blue-500" },
        ].map(link => (
          <a key={link.href} href={link.href} className={`card p-5 border-l-4 ${link.color} group`}>
            <p className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">{link.label}</p>
            <p className="text-sm text-gray-400 mt-1">{link.desc}</p>
          </a>
        ))}
      </div>
    </div>
  )
}
