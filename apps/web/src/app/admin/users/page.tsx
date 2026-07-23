"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { api } from "@/lib/api"

interface User { id: string; name: string; email: string; role: string; isActive: boolean; emailVerified: boolean; createdAt: string }

export default function AdminUsersPage() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])

  async function load() {
    try {
      const data = await (await fetch("http://localhost:4000/api/v1/admin/users", { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })).json()
      if (!data.success) router.push("/")
      else setUsers(data.data)
    } catch { router.push("/") }
  }

  useEffect(() => { if (!localStorage.getItem("token")) router.push("/login"); else load() }, [])

  async function toggleActive(id: string, current: boolean) {
    await fetch(`http://localhost:4000/api/v1/admin/users/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` }, body: JSON.stringify({ isActive: !current }) })
    load()
  }

  return (
    <main className="max-w-4xl mx-auto p-4 space-y-4">
      <a href="/admin" className="text-sm text-primary-600">&larr; Volver al panel</a>
      <h1 className="text-2xl font-bold text-primary-700">Usuarios</h1>
      <div className="space-y-2">
        {users.map((u) => (
          <div key={u.id} className="flex items-center justify-between border rounded p-3 bg-white">
            <div><p className="font-medium">{u.name}</p><p className="text-sm text-gray-500">{u.email} · {u.role}</p></div>
            <button onClick={() => toggleActive(u.id, u.isActive)}
              className={`text-sm px-3 py-1 rounded ${u.isActive ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
              {u.isActive ? "Desactivar" : "Activar"}
            </button>
          </div>
        ))}
      </div>
    </main>
  )
}
