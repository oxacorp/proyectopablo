
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  Home, 
  Gift, 
  Users, 
  ShoppingCart, 
  Crown,
  QrCode,
  Settings,
} from 'lucide-react'
import { NavbarClient } from './navbar-client'

export async function Navbar() {
  // Cargar configuración dinámica
  let configuracion = null
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/configuracion-publica`, {
      cache: 'no-store'
    })
    if (response.ok) {
      configuracion = await response.json()
    }
  } catch (error) {
    console.error('Error loading navbar configuration:', error)
  }
  const navigation = [
    { name: 'Inicio', href: '/' },
    { name: 'Registro Cliente', href: '/registro-cliente' },
    { name: 'Registro Compra', href: '/registro-compra' },
    { name: 'Sorteo', href: '/sorteo' },
    { name: 'Gran Premio', href: '/gran-premio' },
    { name: 'Código QR', href: '/qr-code' },
    { name: 'Administrador', href: '/admin' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-red-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative w-12 h-12">
              <Image
                src={configuracion?.logoUrl || "/Logo_Avicarnes.png"}
                alt={`${configuracion?.nombreMarca || "AVICARNES"} Logo`}
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-red-600">
                {configuracion?.nombreMarca || "AVICARNES"}
              </h1>
              <p className="text-xs text-yellow-600 font-medium">
                {configuracion?.nombreSorteo || "Sorteo Navideño"}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation?.map((item, index) => {
              const icons = [Home, Users, ShoppingCart, Gift, Crown, QrCode, Settings]
              const Icon = icons[index]
              return (
                <Link key={item?.name} href={item?.href || '#'}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-700 hover:text-red-600 hover:bg-red-50"
                  >
                    {Icon && <Icon className="w-4 h-4 mr-2" />}
                    {item?.name}
                  </Button>
                </Link>
              )
            })}
          </div>

          {/* Mobile/Desktop Navigation with Session */}
          <NavbarClient navigation={navigation} />
        </div>
      </div>
    </nav>
  )
}
