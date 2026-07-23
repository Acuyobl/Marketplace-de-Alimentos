"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

type Product = {
  id: number; name: string; description: string; price: number; stock: number; unit: string;
  images: { url: string }[]; category: { id: number; name: string };
  supplier: { id: string; avgRating: number; totalReviews: number; user: { name: string } }
}

type ReviewData = { reviews: any[]; avgRating: number; totalReviews: number }

export default function ProductDetail({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [reviews, setReviews] = useState<ReviewData | null>(null)
  const [similar, setSimilar] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => { api.get(`/api/v1/products/${params.id}`).then(r => setProduct(r)) }, [params.id])
  useEffect(() => { api.get(`/api/v1/reviews/product/${params.id}`).then(setReviews).catch(() => {}) }, [params.id])
  useEffect(() => { api.get(`/api/v1/compare/similar/${params.id}`).then(r => setSimilar(r.similar || [])).catch(() => {}) }, [params.id])
  useEffect(() => { const t = localStorage.getItem("token"); if (t) setUser({}) }, [])

  const addToCart = async () => {
    const token = localStorage.getItem("token")
    if (!token) return router.push("/login")
    await api.post("/api/v1/cart/items", { productId: Number(params.id), quantity: qty })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (!product) return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="card p-8 animate-pulse space-y-4">
        <div className="bg-gray-200 rounded-2xl h-64" />
        <div className="bg-gray-200 rounded h-6 w-1/3" />
        <div className="bg-gray-200 rounded h-4 w-2/3" />
      </div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="text-sm text-gray-400 mb-6">
        <a href="/" className="hover:text-brand-600">Productos</a>
        <span className="mx-2">/</span>
        <span className="text-gray-600">{product.category.name}</span>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-80 sm:h-96 flex items-center justify-center overflow-hidden">
          {product.images?.[0] ? (
            <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <svg className="w-20 h-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          )}
        </div>

        <div>
          <span className="badge-green">{product.category.name}</span>
          <h1 className="text-3xl font-bold text-gray-900 mt-3">{product.name}</h1>
          <p className="text-gray-500 mt-2">{product.description}</p>

          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-4xl font-bold text-gray-900">₡{Number(product.price).toLocaleString("es-CR")}</span>
            <span className="text-gray-400 text-lg">/{product.unit}</span>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="text-gray-500">Vendido por:</span>
            <a href={`/supplier/${product.supplier.id}`} className="text-brand-600 font-medium hover:underline">{product.supplier.user.name}</a>
            {reviews && reviews.totalReviews > 0 && (
              <span className="text-yellow-500 ml-2">★ {reviews.avgRating.toFixed(1)} ({reviews.totalReviews})</span>
            )}
          </div>

          <div className="mt-6 border-t border-gray-100 pt-6">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Cantidad:</span>
              <div className="flex items-center border-2 border-gray-200 rounded-xl">
                <button onClick={() => qty > 1 && setQty(q => q - 1)} className="px-4 py-2 text-gray-500 hover:text-brand-600 transition-colors">−</button>
                <span className="px-4 py-2 font-medium text-gray-900 min-w-[3rem] text-center">{qty}</span>
                <button onClick={() => qty < product.stock && setQty(q => q + 1)} className="px-4 py-2 text-gray-500 hover:text-brand-600 transition-colors">+</button>
              </div>
              <span className="text-sm text-gray-400">({product.stock} disponibles)</span>
            </div>

            <button
              onClick={addToCart}
              className={`mt-6 w-full sm:w-auto btn-primary text-base flex items-center justify-center gap-2 ${added ? "!bg-green-500" : ""}`}
            >
              {added ? (
                <>✓ Agregado al carrito</>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                  </svg>
                  Agregar al carrito
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Comparar precios</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {similar.map(p => (
              <a key={p.id} href={`/products/${p.id}`} className="card p-3 group">
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl h-24 flex items-center justify-center mb-2 overflow-hidden">
                  {p.images?.[0] ? (
                    <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  ) : (
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  )}
                </div>
                <p className="font-medium text-sm text-gray-900 truncate group-hover:text-brand-600 transition-colors">{p.name}</p>
                <p className="text-xs text-gray-400 truncate">{p.supplier?.user?.name}</p>
                <p className="font-bold text-brand-600 mt-1">₡{Number(p.price).toLocaleString("es-CR")}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          Reseñas {reviews && <span className="text-gray-400 font-normal">({reviews.totalReviews})</span>}
        </h2>
        {reviews && reviews.reviews.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center text-yellow-500 text-2xl">
                {[1,2,3,4,5].map(s => (
                  <span key={s} className={s <= Math.round(reviews.avgRating) ? "" : "text-gray-300"}>★</span>
                ))}
              </div>
              <span className="text-lg font-semibold text-gray-900">{reviews.avgRating.toFixed(1)}</span>
              <span className="text-gray-400">({reviews.totalReviews} reseñas)</span>
            </div>
            {reviews.reviews.map((r: any) => (
              <div key={r.id} className="card p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900">{r.user?.name || "Anónimo"}</span>
                    <div className="flex text-yellow-500 text-sm">
                      {[1,2,3,4,5].map(s => <span key={s} className={s <= r.rating ? "" : "text-gray-300"}>★</span>)}
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString("es-CR")}</span>
                </div>
                {r.title && <p className="font-medium text-gray-800 mt-2">{r.title}</p>}
                {r.comment && <p className="text-sm text-gray-600 mt-1">{r.comment}</p>}
              </div>
            ))}
          </div>
        ) : (
          <div className="card p-8 text-center text-gray-400">
            <p>Este producto aún no tiene reseñas</p>
          </div>
        )}
      </section>
    </div>
  )
}
