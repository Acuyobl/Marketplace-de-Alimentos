"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "cliente" })
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    try {
      const data = await api.auth.register(form)
      localStorage.setItem("token", data.token)
      router.push("/")
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-center text-primary-700">Crear Cuenta</h1>
        {error && <p className="text-red-600 text-sm text-center">{error}</p>}
        <input type="text" placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border rounded px-3 py-2" required />
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border rounded px-3 py-2" required />
        <input type="password" placeholder="Contraseña" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border rounded px-3 py-2" required minLength={6} />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="w-full border rounded px-3 py-2">
          <option value="cliente">Comprador</option>
          <option value="proveedor">Proveedor</option>
        </select>
        <button type="submit" className="w-full bg-primary-600 text-white rounded py-2 hover:bg-primary-700">
          Registrarse
        </button>
        <p className="text-sm text-center text-gray-500">
          ¿Ya tienes cuenta? <a href="/login" className="text-primary-600 underline">Inicia sesión</a>
        </p>
      </form>
    </main>
  )
}
