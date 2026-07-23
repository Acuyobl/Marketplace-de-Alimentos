"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"

interface Product { id: string; name: string; slug: string; price: number; stock: number; isActive: boolean; category: { name: string }; supplier: { user: { name: string } } }

export default function AdminProductsPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null

  useEffect(() => {
    if (!token) return void router.push("/login")
    fetch("http://localhost:4000/api/v1/admin/suppliers", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then((d) => {
        if (!d.success) router.push("/")
        else {
          const all: Product[] = []
          d.data.forEach((s: { products: Product[] }) => all.push(...(s as unknown as { _count: { products: number } } as Record<string, unknown>) as unknown as Product[]))
        }
      }).catch(() => {})
    api.products.list().then((d) => setProducts(d as Product[])).catch(() => {})
  }, [])

  return (
    <main className="max-w-5xl mx-auto p-4 space-y-4">
      <a href="/admin" className="text-sm text-primary-600">&larr; Volver al panel</a>
      <h1 className="text-2xl font-bold text-primary-700">Productos</h1>
      <div className="space-y-2">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between border rounded p-3 bg-white">
            <div>
              <p className="font-medium">{p.name}</p>
              <p className="text-sm text-gray-500">₡{p.price.toLocaleString()} · Stock: {p.stock} · {p.isActive ? "Activo" : "Inactivo"}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
