"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type Product = { id: number; name: string; price: number; stock: number; unit: string; category: { name: string } }

export default function SupplierProducts() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: "", description: "", price: "", categoryId: "", stock: "", unit: "kg" })
  const [categories, setCategories] = useState<any[]>([])

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    api.get("/api/v1/categories").then(r => setCategories(r)).catch(() => {})
    api.get("/api/v1/supplier/products").then(r => setProducts(r)).catch(() => {})
  }, [router])

  const createProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    await api.post("/api/v1/products", {
      name: form.name, description: form.description,
      price: Number(form.price), stock: Number(form.stock),
      categoryId: Number(form.categoryId), unitType: form.unit,
    })
    setShowForm(false)
    setForm({ name: "", description: "", price: "", categoryId: "", stock: "", unit: "kg" })
    api.get("/api/v1/supplier/products").then(r => setProducts(r)).catch(() => {})
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mis productos</h1>
          <p className="text-sm text-gray-400 mt-1">Gestiona tu catálogo de productos</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm">
          {showForm ? "Cancelar" : "+ Nuevo producto"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={createProduct} className="card p-6 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
            <select className="input" value={form.categoryId} onChange={e => setForm({ ...form, categoryId: e.target.value })} required>
              <option value="">Seleccionar</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
            <textarea className="input" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Precio (₡)</label>
            <input className="input" type="number" min="0" step="0.01" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Unidad</label>
            <select className="input" value={form.unit} onChange={e => setForm({ ...form, unit: e.target.value })}>
              <option value="kg">Kg</option>
              <option value="g">Gramo</option>
              <option value="unidad">Unidad</option>
              <option value="litro">Litro</option>
              <option value="caja">Caja</option>
              <option value="docena">Docena</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
            <input className="input" type="number" min="0" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required />
          </div>
          <div className="flex items-end">
            <button className="btn-primary">Guardar producto</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="card p-4">
            <span className="badge-blue text-xs">{p.category.name}</span>
            <h3 className="font-semibold text-gray-900 mt-2">{p.name}</h3>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-bold text-lg text-gray-900">₡{Number(p.price).toLocaleString("es-CR")}</span>
              <span className="text-sm text-gray-400">/{p.unit}</span>
            </div>
            <p className="text-sm text-gray-400 mt-1">Stock: {p.stock}</p>
          </div>
        ))}
        {products.length === 0 && !showForm && (
          <div className="sm:col-span-2 lg:col-span-3 text-center py-16 text-gray-400">
            No tienes productos. Crea tu primer producto.
          </div>
        )}
      </div>
    </div>
  )
}
