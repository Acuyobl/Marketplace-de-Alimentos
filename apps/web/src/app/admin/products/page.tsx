"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"

type Product = { id: number; name: string; price: number; stock: number; isActive: boolean; category: { name: string }; supplier: { user: { name: string } } }

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    api.get("/api/products?limit=100").then(r => setProducts(r.data)).catch(() => {})
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-8">
        <a href="/admin" className="text-sm text-gray-400 hover:text-brand-600">Admin</a>
        <span className="text-sm text-gray-400">/</span>
        <h1 className="text-2xl font-bold text-gray-900">Productos</h1>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {["Producto", "Proveedor", "Categoría", "Precio", "Stock", "Estado"].map(h => (
                <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-3 font-medium text-gray-900">{p.name}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{p.supplier?.user?.name || "—"}</td>
                <td className="px-4 py-3"><span className="badge-blue text-xs">{p.category?.name || "—"}</span></td>
                <td className="px-4 py-3 font-medium">₡{Number(p.price).toLocaleString("es-CR")}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{p.stock}</td>
                <td className="px-4 py-3"><span className={p.isActive ? "badge-green" : "badge-red"}>{p.isActive ? "Activo" : "Inactivo"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && <p className="text-center text-gray-400 py-8">No hay productos</p>}
      </div>
    </div>
  )
}
