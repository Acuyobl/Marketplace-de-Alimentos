"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"

type Category = { id: number; name: string; description: string | null }
type Product = {
  id: number; name: string; description: string; price: number; images: { url: string }[];
  category: { id: number; name: string }; stock: number; unit: string;
  supplier: { id: string; avgRating: number; user: { name: string } }
}

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState("")
  const [selectedCat, setSelectedCat] = useState<number | "">("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get("/api/v1/categories").then(res => setCategories(res)).catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams()
    if (search) params.set("search", search)
    if (selectedCat) params.set("categoryId", String(selectedCat))
    api.get(`/api/v1/products?${params}`).then(res => setProducts(res)).catch(() => {})
      .finally(() => setLoading(false))
  }, [search, selectedCat])

  return (
    <>
      <section className="bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
              Alimentos frescos<br />
              <span className="text-brand-200">al por mayor</span>
            </h1>
            <p className="mt-4 text-lg text-brand-100">
              Conectamos productores locales con compradores mayoristas. Precios justos, productos frescos, entrega directa.
            </p>
            <div className="mt-8 relative max-w-md">
              <input
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-brand-200 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
                placeholder="Buscar productos..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <svg className="absolute left-3 top-3.5 w-5 h-5 text-brand-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCat("")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCat === "" ? "bg-brand-600 text-white shadow-md" : "bg-white text-gray-600 hover:bg-brand-50 border border-gray-200"
            }`}
          >Todos</button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCat === cat.id ? "bg-brand-600 text-white shadow-md" : "bg-white text-gray-600 hover:bg-brand-50 border border-gray-200"
              }`}
            >{cat.name}</button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="card p-4 animate-pulse">
                <div className="bg-gray-200 rounded-xl h-40 mb-3" />
                <div className="bg-gray-200 rounded h-4 w-3/4 mb-2" />
                <div className="bg-gray-200 rounded h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <svg className="mx-auto w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <p className="mt-4 text-gray-500 text-lg">No encontramos productos con esos criterios</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map(p => (
              <a key={p.id} href={`/products/${p.id}`} className="card p-3 sm:p-4 group">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl h-32 sm:h-40 flex items-center justify-center mb-3 overflow-hidden">
                  {p.images?.[0] ? (
                    <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  )}
                </div>
                <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">{p.category.name}</span>
                <h3 className="font-semibold text-gray-900 mt-1.5 text-sm sm:text-base group-hover:text-brand-600 transition-colors truncate">{p.name}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{p.supplier?.user?.name}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-bold text-lg text-gray-900">₡{Number(p.price).toLocaleString("es-CR")}</span>
                  <span className="text-xs text-gray-400">/{p.unit}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      <section className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: "🛒", title: "Compra al por mayor", desc: "Precios especiales para volúmenes grandes" },
            { icon: "🚜", title: "Producto local", desc: "Apoyamos a productores costarricenses" },
            { icon: "🚚", title: "Entrega directa", desc: "Del productor a tu negocio sin intermediarios" },
          ].map(item => (
            <div key={item.title} className="text-center p-6 rounded-2xl bg-brand-50/50">
              <span className="text-3xl">{item.icon}</span>
              <h3 className="font-semibold text-gray-900 mt-2">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
