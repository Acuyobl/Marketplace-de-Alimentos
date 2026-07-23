"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type Dashboard = { totalProducts: number; totalOrders: number; totalRevenue: string; activeProducts: number }
type SubInfo = { plan: { id: string; name: string; commissionRate: number }; productCount: number; maxProducts: number }

export default function Supplier() {
  const router = useRouter()
  const [stats, setStats] = useState<Dashboard | null>(null)
  const [sub, setSub] = useState<SubInfo | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    api.get("/api/v1/supplier/dashboard").then(r => setStats(r.stats)).catch(() => {})
    api.get("/api/v1/subscriptions/supplier").then(r => setSub({ plan: r.plan, productCount: r.productCount, maxProducts: r.maxProducts })).catch(() => {})
  }, [router])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-warm-500 rounded-xl flex items-center justify-center text-white font-bold">P</div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Proveedor</h1>
          <p className="text-sm text-gray-400">Controla tus ventas y productos</p>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Productos activos", value: stats.activeProducts, color: "from-brand-500 to-brand-600" },
            { label: "Total productos", value: stats.totalProducts, color: "from-blue-500 to-blue-600" },
            { label: "Pedidos recibidos", value: stats.totalOrders, color: "from-purple-500 to-purple-600" },
            { label: "Ingresos totales", value: `₡${Number(stats.totalRevenue).toLocaleString("es-CR")}`, color: "from-warm-500 to-warm-600" },
          ].map(s => (
            <div key={s.label} className={`card p-5 bg-gradient-to-br ${s.color} text-white`}>
              <p className="text-sm opacity-90">{s.label}</p>
              <p className="text-2xl font-bold mt-1">{s.value}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { href: "/supplier/products", label: "Mis productos", desc: "Gestionar catálogo", color: "border-l-brand-500" },
          { href: "/supplier/orders", label: "Pedidos", desc: "Ver pedidos recibidos", color: "border-l-warm-500" },
          { href: "/supplier/delivery-zones", label: "Zonas de entrega", desc: "Configurar delivery", color: "border-l-blue-500" },
          { href: "/supplier/subscription", label: "Plan y suscripción", desc: sub ? `${sub.plan.name} · ${sub.productCount}/${sub.maxProducts === -1 ? "∞" : sub.maxProducts} prods` : "Ver planes", color: "border-l-purple-500" },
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
