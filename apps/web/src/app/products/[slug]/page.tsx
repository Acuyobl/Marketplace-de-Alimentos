"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { api } from "@/lib/api"

interface Product {
  id: string
  name: string
  price: number
  unitType: string
  stock: number
  description: string | null
  images: { url: string; isPrimary: boolean }[]
  variants: { id: string; name: string; price: number; stock: number }[]
  supplier: { id: string; avgRating: number; user: { name: string } }
  category: { name: string; slug: string }
}

export default function ProductDetailPage() {
  const { slug } = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    api.products.get(slug as string).then((data) => setProduct(data as Product)).catch(() => router.push("/")).finally(() => setLoading(false))
  }, [slug])

  async function addToCart() {
    if (!localStorage.getItem("token")) return void router.push("/login")
    setAdding(true)
    try {
      await api.cart.add(product!.id, qty)
      router.push("/cart")
    } catch {}
    setAdding(false)
  }

  if (loading) return <main className="p-8 text-center"><p className="text-gray-500">Cargando...</p></main>
  if (!product) return null

  return (
    <main className="max-w-4xl mx-auto p-4 grid md:grid-cols-2 gap-8">
      <div className="h-80 bg-gray-100 rounded flex items-center justify-center text-gray-400">
        {product.images?.[0]?.url ? <img src={product.images[0].url} alt="" className="h-full w-full object-cover rounded" /> : "Sin imagen"}
      </div>

      <div className="space-y-4">
        <p className="text-sm text-gray-500">{product.category?.name}</p>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-3xl font-bold text-primary-700">₡{product.price.toLocaleString()}</p>
        <p className="text-sm text-gray-500">Por {product.unitType} · Stock: {product.stock}</p>
        {product.description && <p className="text-gray-600">{product.description}</p>}
        <p className="text-sm text-gray-500">Proveedor: {product.supplier?.user?.name}</p>

        <div className="flex items-center gap-4">
          <div className="flex items-center border rounded">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 hover:bg-gray-100">-</button>
            <span className="px-4 py-2">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="px-3 py-2 hover:bg-gray-100">+</button>
          </div>
          <button onClick={addToCart} disabled={adding}
            className="flex-1 bg-primary-600 text-white rounded py-3 hover:bg-primary-700 disabled:opacity-50 text-center">
            {adding ? "Agregando..." : "Agregar al Carrito"}
          </button>
        </div>
      </div>
    </main>
  )
}
