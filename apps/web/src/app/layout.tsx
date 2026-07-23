import type { Metadata } from "next"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Marketplace de Alimentos al por Mayor",
  description: "Conectamos proveedores de alimentos con compradores al por mayor",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <nav className="bg-white border-b shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="/" className="text-lg font-bold text-primary-700">Marketplace</a>
            <div className="flex items-center gap-4 text-sm">
              <a href="/cart" className="hover:text-primary-600">Carrito</a>
              <a href="/orders" className="hover:text-primary-600">Órdenes</a>
              <a href="/supplier" className="hover:text-primary-600">Vender</a>
              <a href="/admin" className="hover:text-primary-600">Admin</a>
              <a href="/login" className="hover:text-primary-600">Ingresar</a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}
