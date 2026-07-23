"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type Plan = { id: string; name: string; price: number; currency: string; maxProducts: number; featured: boolean; commissionRate: number; interval?: string }
type SubData = { plan: Plan; productCount: number; maxProducts: number }

export default function Subscription() {
  const router = useRouter()
  const [data, setData] = useState<SubData | null>(null)
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    Promise.all([
      api.get("/api/v1/subscriptions/plans"),
      api.get("/api/v1/subscriptions/supplier"),
    ]).then(([plansRes, subRes]) => {
      setPlans(plansRes)
      setData(subRes)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [router])

  const subscribe = async (planId: string) => {
    await api.post("/api/v1/subscriptions/supplier/subscribe", { planId })
    const subRes = await api.get("/api/v1/subscriptions/supplier")
    setData(subRes)
  }

  const cancel = async () => {
    if (!confirm("¿Cancelar suscripción? Volverás al plan gratuito.")) return
    await api.post("/api/v1/subscriptions/supplier/cancel")
    const subRes = await api.get("/api/v1/subscriptions/supplier")
    setData(subRes)
  }

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-16"><div className="card p-8 animate-pulse h-64" /></div>

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Planes de suscripción</h1>
        <p className="text-sm text-gray-400 mt-1">Elige el plan que mejor se adapte a tu negocio</p>
      </div>

      {data && (
        <div className="card p-5 mb-8 bg-gradient-to-r from-brand-50 to-blue-50 border border-brand-100">
          <p className="text-sm text-gray-600">
            Plan actual: <strong className="text-brand-700 capitalize">{data.plan.name}</strong> · 
            Comisión: <strong>{data.plan.commissionRate}%</strong> · 
            Productos: <strong>{data.productCount}/{data.maxProducts === -1 ? "∞" : data.maxProducts}</strong>
          </p>
          {data.plan.id !== "free" && (
            <button onClick={cancel} className="mt-2 text-sm text-red-600 hover:text-red-800 font-medium">Cancelar suscripción</button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map(plan => {
          const isCurrent = data?.plan?.id === plan.id
          return (
            <div key={plan.id} className={`card p-6 flex flex-col ${plan.featured ? "ring-2 ring-brand-500" : ""} ${isCurrent ? "bg-brand-50" : ""}`}>
              {plan.featured && <span className="badge-green text-xs self-start mb-2">Recomendado</span>}
              <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                <span className="text-gray-400 text-sm">/{plan.interval || "mes"}</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-gray-600 flex-1">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Comisión: {plan.commissionRate}%
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  {plan.maxProducts === -1 ? "Productos ilimitados" : `Hasta ${plan.maxProducts} productos`}
                </li>
                {plan.id === "free" && (
                  <li className="flex items-center gap-2 text-gray-400">
                    <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Sin soporte prioritario
                  </li>
                )}
                {plan.id !== "free" && (
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Soporte prioritario
                  </li>
                )}
              </ul>
              <button
                onClick={() => subscribe(plan.id)}
                disabled={isCurrent}
                className={`mt-6 w-full py-2.5 rounded-xl font-medium text-sm transition-all ${
                  isCurrent ? "bg-gray-100 text-gray-400 cursor-not-allowed" :
                  plan.id === "free" ? "btn-secondary" : "btn-primary"
                }`}
              >
                {isCurrent ? "Plan actual" : plan.price === 0 ? "Gratuito" : "Suscribirse"}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
