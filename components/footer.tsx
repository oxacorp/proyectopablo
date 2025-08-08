

import Link from 'next/link'
import { MapPin, Phone, Clock } from 'lucide-react'

export async function Footer() {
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
    console.error('Error loading footer configuration:', error)
  }
  return (
    <footer className="bg-gradient-to-r from-red-600 to-yellow-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
          {/* Información de contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {configuracion?.nombreMarca || "AVICARNES"}
            </h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">Contáctanos por WhatsApp</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Lun - Dom: 7:00 AM - 8:00 PM</span>
              </div>
            </div>
          </div>

          {/* Las 4 sucursales */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Nuestras 4 Sucursales</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span><strong>Principal:</strong> Tejar y Sarar</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span><strong>Sucursal 1:</strong> Antonio Vega Muños y Vargas Machuca</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span><strong>Sucursal 2:</strong> Plaza Los Leones</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span><strong>Sucursal 3:</strong> Centro Comercial Maracay Plaza</span>
              </div>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces</h3>
            <div className="space-y-2">
              <Link href="/sorteo" className="block text-sm hover:text-yellow-200 transition-colors">
                Participar en Sorteo
              </Link>
              <Link href="/gran-premio" className="block text-sm hover:text-yellow-200 transition-colors">
                Gran Premio Navideño
              </Link>
              <Link href="/qr-code" className="block text-sm hover:text-yellow-200 transition-colors">
                Código QR
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-6 pt-6 text-center text-sm text-white/80">
          <p>&copy; 2024 {configuracion?.nombreMarca || "AVICARNES"}. Todos los derechos reservados.</p>
          <p className="text-xs mt-1 opacity-75">
            {configuracion?.nombreSorteo || "Sorteo Navideño"} - Sistema de Premios
          </p>
        </div>
      </div>
    </footer>
  )
}

