"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    try {
      const data = await api.auth.login(email, password)
      localStorage.setItem("token", data.token)
      router.push("/")
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-center text-primary-700">Iniciar Sesión</h1>
        {error && <p className="text-red-600 text-sm text-center">{error}</p>}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded px-3 py-2" required />
        <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded px-3 py-2" required />
        <button type="submit" className="w-full bg-primary-600 text-white rounded py-2 hover:bg-primary-700">
          Entrar
        </button>
        <p className="text-sm text-center text-gray-500">
          ¿No tienes cuenta? <a href="/register" className="text-primary-600 underline">Regístrate</a>
        </p>
      </form>
    </main>
  )
}
