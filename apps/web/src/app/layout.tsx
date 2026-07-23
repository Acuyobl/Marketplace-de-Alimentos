import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Marketplace de Alimentos al por Mayor",
  description: "Conectamos proveedores de alimentos con compradores al por mayor",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-gradient-to-br from-gray-50 via-white to-brand-50 text-gray-900 min-h-screen`}>
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <a href="/" className="flex items-center gap-2">
                <span className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">M</span>
                <span className="font-bold text-lg text-gray-900">Market<span className="text-brand-600">place</span></span>
              </a>
              <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-gray-600">
                <a href="/" className="hover:text-brand-600 transition-colors">Productos</a>
                <a href="/compare" className="hover:text-brand-600 transition-colors">Comparar</a>
                <a href="/cart" className="hover:text-brand-600 transition-colors">Carrito</a>
                <a href="/orders" className="hover:text-brand-600 transition-colors">Órdenes</a>
                <a href="/supplier" className="hover:text-brand-600 transition-colors">Vender</a>
                <a href="/admin" className="hover:text-brand-600 transition-colors">Admin</a>
              </div>
              <div className="flex items-center gap-3">
                <a href="/login" className="btn-secondary text-sm !py-2 !px-4">Ingresar</a>
                <a href="/register" className="btn-primary text-sm !py-2 !px-4">Registrarse</a>
              </div>
            </div>
          </div>
        </nav>
        {children}
        <footer className="border-t border-gray-100 bg-white/50 mt-16">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center text-sm text-gray-400">
            Marketplace de Alimentos al por Mayor &copy; {new Date().getFullYear()}
          </div>
        </footer>
      </body>
    </html>
  )
}
