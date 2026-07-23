"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"

type Product = { id: string; name: string; price: number; unitType: string; stock: number; supplier: { user: { name: string }; avgRating: number }; images: { url: string }[]; category: { name: string } }

export default function Compare() {
  const [categories, setCategories] = useState<any[]>([])
  const [selectedCat, setSelectedCat] = useState("")
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => { api.get("/api/v1/categories").then(setCategories).catch(() => {}) }, [])

  useEffect(() => {
    if (!selectedCat) { setProducts([]); return }
    api.get(`/api/v1/compare/by-category/${selectedCat}`).then(setProducts).catch(() => {})
  }, [selectedCat])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Comparador de precios</h1>
      <p className="text-gray-400 mb-8">Compara productos de diferentes proveedores y encontrá el mejor precio</p>

      <div className="flex flex-wrap gap-2 mb-8">
        <select className="input max-w-xs" value={selectedCat} onChange={e => setSelectedCat(e.target.value)}>
          <option value="">Seleccionar categoría</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {products.length > 0 && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {["Producto", "Proveedor", "Precio", "Unidad", "Rating", "Stock", ""].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-gray-900">{p.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{p.supplier?.user?.name || "—"}</td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-brand-600">₡{Number(p.price).toLocaleString("es-CR")}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">{p.unitType || "kg"}</td>
                  <td className="px-4 py-3 text-sm text-yellow-500">{p.supplier?.avgRating ? `★ ${p.supplier.avgRating.toFixed(1)}` : "—"}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{p.stock}</td>
                  <td className="px-4 py-3">
                    <a href={`/products/${p.id}`} className="text-brand-600 hover:text-brand-800 text-sm font-medium">Ver</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
