"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"

interface Product { id: string; name: string; slug: string; price: number; stock: number; unitType: string; isActive: boolean; category: { name: string }; _count: { orderItems: number } }

export default function SupplierProductsPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: "", slug: "", categoryId: "", price: 0, unitType: "unidad", stock: 0 })
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([])

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null

  async function load() {
    if (!token) return
    const [pRes, cRes] = await Promise.all([
      fetch("http://localhost:4000/api/v1/supplier/products", { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
      api.categories.list(),
    ])
    if (pRes.success) setProducts(pRes.data)
    setCategories(cRes as { id: string; name: string }[])
  }

  useEffect(() => { if (!localStorage.getItem("token")) router.push("/login"); else load() }, [])

  async function createProduct() {
    await fetch("http://localhost:4000/api/v1/products", {
      method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    })
    setShowForm(false)
    setForm({ name: "", slug: "", categoryId: "", price: 0, unitType: "unidad", stock: 0 })
    load()
  }

  return (
    <main className="max-w-4xl mx-auto p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div><a href="/supplier" className="text-sm text-primary-600">&larr; Dashboard</a><h1 className="text-2xl font-bold text-primary-700">Mis Productos</h1></div>
        <button onClick={() => setShowForm(!showForm)} className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700">
          {showForm ? "Cancelar" : "Nuevo Producto"}
        </button>
      </div>

      {showForm && (
        <div className="border rounded p-4 bg-white space-y-3">
          <input placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
            className="w-full border rounded px-3 py-2" />
          <input placeholder="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full border rounded px-3 py-2" />
          <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="w-full border rounded px-3 py-2">
            <option value="">Seleccionar categoría</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <div className="flex gap-2">
            <input type="number" placeholder="Precio" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="flex-1 border rounded px-3 py-2" />
            <select value={form.unitType} onChange={(e) => setForm({ ...form, unitType: e.target.value })} className="border rounded px-3 py-2">
              {["unidad", "kilogramo", "libra", "litro", "caja", "paquete", "saco", "docena"].map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} className="w-full border rounded px-3 py-2" />
          <button onClick={createProduct} className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700">Crear</button>
        </div>
      )}

      <div className="space-y-2">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between border rounded p-3 bg-white">
            <div>
              <p className="font-medium">{p.name}</p>
              <p className="text-sm text-gray-500">₡{p.price.toLocaleString()} · Stock: {p.stock} · {p.unitType} · {p.category?.name} · {p._count?.orderItems} vendidos</p>
            </div>
            <p className={`text-sm font-medium ${p.isActive ? "text-green-600" : "text-red-600"}`}>{p.isActive ? "Activo" : "Inactivo"}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
