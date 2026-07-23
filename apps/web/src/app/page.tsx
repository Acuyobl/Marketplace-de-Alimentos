"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"

interface Product {
  id: string
  name: string
  slug: string
  price: number
  unitType: string
  stock: number
  images: { url: string }[]
  supplier: { id: string; avgRating: number; user: { name: string } }
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState("")

  useEffect(() => {
    api.products.list().then((data) => setProducts(data as Product[])).catch(() => {})
  }, [])

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="max-w-6xl mx-auto p-4 space-y-6">
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold text-primary-700">Alimentos al por Mayor</h1>
        <p className="text-gray-500 mt-2">Encuentra los mejores precios para tu negocio</p>
      </div>

      <input type="text" placeholder="Buscar productos..." value={search} onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md mx-auto block border rounded-lg px-4 py-2" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((product) => (
          <a key={product.id} href={`/products/${product.slug}`}
            className="border rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
            <div className="h-32 bg-gray-100 rounded mb-2 flex items-center justify-center text-gray-400 text-sm">
              {product.images?.[0]?.url ? <img src={product.images[0].url} alt="" className="h-full w-full object-cover rounded" /> : "Sin imagen"}
            </div>
            <p className="font-semibold text-sm truncate">{product.name}</p>
            <p className="text-primary-700 font-bold">₡{product.price.toLocaleString()}</p>
            <p className="text-xs text-gray-400">{product.unitType} · {product.supplier?.user?.name}</p>
          </a>
        ))}
      </div>
    </main>
  )
}
