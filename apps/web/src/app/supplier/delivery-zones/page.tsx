"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type Zone = {
  id: string; name: string; baseRate: number; ratePerKm: number;
  minOrderForFree: number; estimatedDays: number; isActive: boolean
}

export default function DeliveryZones() {
  const router = useRouter()
  const [zones, setZones] = useState<Zone[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: "", baseRate: "", ratePerKm: "", minOrderForFree: "", estimatedDays: "1" })
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    api.get("/api/v1/supplier/delivery-zones").then(setZones).catch(() => {})
  }, [router])

  const saveZone = async (e: React.FormEvent) => {
    e.preventDefault()
    const body = {
      name: form.name, baseRate: Number(form.baseRate), ratePerKm: Number(form.ratePerKm),
      minOrderForFree: Number(form.minOrderForFree), estimatedDays: Number(form.estimatedDays),
    }
    if (editingId) {
      await api.put(`/api/v1/supplier/delivery-zones/${editingId}`, body)
    } else {
      await api.post("/api/v1/supplier/delivery-zones", body)
    }
    setShowForm(false)
    setEditingId(null)
    setForm({ name: "", baseRate: "", ratePerKm: "", minOrderForFree: "", estimatedDays: "1" })
    api.get("/api/v1/supplier/delivery-zones").then(setZones).catch(() => {})
  }

  const deleteZone = async (id: string) => {
    if (!confirm("¿Eliminar esta zona?")) return
    await api.delete(`/api/v1/supplier/delivery-zones/${id}`)
    api.get("/api/v1/supplier/delivery-zones").then(setZones).catch(() => {})
  }

  const editZone = (zone: Zone) => {
    setForm({
      name: zone.name, baseRate: String(zone.baseRate), ratePerKm: String(zone.ratePerKm),
      minOrderForFree: String(zone.minOrderForFree), estimatedDays: String(zone.estimatedDays),
    })
    setEditingId(zone.id)
    setShowForm(true)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Zonas de entrega</h1>
          <p className="text-sm text-gray-400 mt-1">Define las zonas donde entregas y sus costos</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ name: "", baseRate: "", ratePerKm: "", minOrderForFree: "", estimatedDays: "1" }) }} className="btn-primary text-sm">
          {showForm ? "Cancelar" : "+ Nueva zona"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={saveZone} className="card p-6 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la zona</label>
            <input className="input" placeholder="Ej: GAM, San José Centro, Heredia" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tarifa base (₡)</label>
            <input className="input" type="number" min="0" step="100" value={form.baseRate} onChange={e => setForm({ ...form, baseRate: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tarifa por km (₡)</label>
            <input className="input" type="number" min="0" step="10" value={form.ratePerKm} onChange={e => setForm({ ...form, ratePerKm: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mínimo para envío gratis (₡)</label>
            <input className="input" type="number" min="0" step="1000" value={form.minOrderForFree} onChange={e => setForm({ ...form, minOrderForFree: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Días estimados de entrega</label>
            <input className="input" type="number" min="1" value={form.estimatedDays} onChange={e => setForm({ ...form, estimatedDays: e.target.value })} required />
          </div>
          <div className="sm:col-span-2 flex gap-3">
            <button className="btn-primary">{editingId ? "Actualizar zona" : "Crear zona"}</button>
          </div>
        </form>
      )}

      {zones.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-500 text-lg">No tienes zonas de entrega configuradas</p>
          <p className="text-gray-400 text-sm mt-1">Crea tu primera zona para que los compradores puedan elegir delivery</p>
        </div>
      ) : (
        <div className="space-y-4">
          {zones.map(zone => (
            <div key={zone.id} className="card p-5 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{zone.name}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-500">
                  <span>₡{zone.baseRate.toLocaleString("es-CR")} base</span>
                  <span>₡{zone.ratePerKm.toLocaleString("es-CR")}/km</span>
                  <span> gratis desde ₡{zone.minOrderForFree.toLocaleString("es-CR")}</span>
                  <span>· {zone.estimatedDays} día(s)</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => editZone(zone)} className="text-sm text-brand-600 hover:text-brand-800 font-medium">Editar</button>
                <button onClick={() => deleteZone(zone.id)} className="text-sm text-red-600 hover:text-red-800 font-medium">Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
