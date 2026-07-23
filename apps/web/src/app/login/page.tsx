"use client"

import { useState } from "react"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const { data } = await api.post("/api/auth/login", { email, password })
      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
      router.push("/")
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al iniciar sesión")
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto">M</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-4">Iniciar sesión</h1>
          <p className="text-gray-500 text-sm mt-1">Accede a tu cuenta de Marketplace</p>
        </div>
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          {error && <p className="text-sm text-red-600 bg-red-50 rounded-xl p-3">{error}</p>}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
            <input className="input" type="email" placeholder="correo@ejemplo.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input className="input" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button disabled={loading} className="btn-primary w-full">{loading ? "Ingresando..." : "Ingresar"}</button>
          <p className="text-center text-sm text-gray-500 pt-2">
            ¿No tienes cuenta? <a href="/register" className="text-brand-600 font-medium hover:underline">Regístrate</a>
          </p>
          <div className="text-xs text-gray-400 bg-gray-50 rounded-xl p-3 text-center">
            Demo: <strong>admin@marketplace.com</strong> / 123456
          </div>
        </form>
      </div>
    </div>
  )
}
