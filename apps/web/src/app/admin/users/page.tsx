"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"

type User = { id: number; name: string; email: string; role: string; active: boolean; createdAt: string }

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([])

  useEffect(() => { api.get("/api/admin/users").then(r => setUsers(r.data)).catch(() => {}) }, [])

  const toggleActive = async (id: number, active: boolean) => {
    await api.patch(`/api/admin/users/${id}`, { active: !active })
    setUsers(prev => prev.map(u => u.id === id ? { ...u, active: !active } : u))
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-8">
        <a href="/admin" className="text-sm text-gray-400 hover:text-brand-600">Admin</a>
        <span className="text-sm text-gray-400">/</span>
        <h1 className="text-2xl font-bold text-gray-900">Usuarios</h1>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {["Nombre", "Email", "Rol", "Estado", "Creado", "Acción"].map(h => (
                <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-gray-50/50">
                <td className="px-4 py-3 font-medium text-gray-900">{u.name}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{u.email}</td>
                <td className="px-4 py-3"><span className="badge-blue">{u.role}</span></td>
                <td className="px-4 py-3"><span className={u.active ? "badge-green" : "badge-red"}>{u.active ? "Activo" : "Inactivo"}</span></td>
                <td className="px-4 py-3 text-sm text-gray-400">{new Date(u.createdAt).toLocaleDateString("es-CR")}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleActive(u.id, u.active)}
                    className={`text-sm font-medium ${u.active ? "text-red-600 hover:text-red-800" : "text-green-600 hover:text-green-800"}`}
                  >{u.active ? "Desactivar" : "Activar"}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
