
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Package, Calendar, MapPin, Phone, User } from 'lucide-react'
import { motion } from 'framer-motion'

interface Compra {
  id: string
  codigo: string
  valor: number
  canal: string
  fechaCreacion: string
  verificada: boolean
  cliente: {
    nombre: string
    telefono: string
    cedula: string
  }
  sucursal?: {
    nombre: string
    direccion: string
  }
}

export default function ComprasVerificadasPage() {
  const [compras, setCompras] = useState<Compra[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    cargarCompras()
  }, [])

  const cargarCompras = async () => {
    try {
      const respuesta = await fetch('/api/compras/verificadas')
      if (respuesta.ok) {
        const datos = await respuesta.json()
        setCompras(datos)
      }
    } catch (error) {
      console.error('Error cargando compras:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const totalCompras = compras.length
  const totalVerificadas = compras.filter(c => c.verificada).length
  const montoTotal = compras.reduce((sum, compra) => sum + compra.valor, 0)

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Compras Verificadas</h1>
            <p className="text-gray-600">
              Transparencia total en nuestro sorteo navideño
            </p>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Package className="w-8 h-8 text-blue-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Compras</p>
                    <p className="text-2xl font-bold text-gray-900">{totalCompras}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Verificadas</p>
                    <p className="text-2xl font-bold text-gray-900">{totalVerificadas}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-yellow-600 font-bold">$</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Monto Total</p>
                    <p className="text-2xl font-bold text-gray-900">${montoTotal.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lista de compras */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                Historial de Compras Verificadas
              </CardTitle>
              <CardDescription>
                Todas las compras registradas son verificadas para garantizar la transparencia del sorteo
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 mx-auto"></div>
                  <p className="text-gray-600 mt-2">Cargando compras...</p>
                </div>
              ) : compras.length === 0 ? (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No hay compras registradas aún</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {compras.map((compra, index) => (
                    <motion.div
                      key={compra.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="border rounded-lg p-4 bg-white"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <div className="font-mono font-semibold text-lg text-gray-900">
                              {compra.codigo}
                            </div>
                            <Badge 
                              variant={compra.verificada ? "default" : "secondary"}
                              className="ml-2"
                            >
                              {compra.verificada ? "Verificada" : "Pendiente"}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <User className="w-4 h-4 mr-2" />
                              <span>{compra.cliente.nombre}</span>
                            </div>
                            <div className="flex items-center">
                              <Phone className="w-4 h-4 mr-2" />
                              <span>{compra.cliente.telefono}</span>
                            </div>
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              <span>{new Date(compra.fechaCreacion).toLocaleDateString()}</span>
                            </div>
                            {compra.sucursal && (
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 mr-2" />
                                <span>{compra.sucursal.nombre}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="mt-4 md:mt-0 md:ml-4 text-right">
                          <div className="text-2xl font-bold text-green-600">
                            ${compra.valor.toFixed(2)}
                          </div>
                          <div className="text-sm text-gray-500">
                            {compra.canal}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="mt-8">
            <CardContent className="p-6">
              <div className="text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Garantía de Transparencia
                </h3>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  En AVICARNES nos comprometemos con la transparencia total. Todas las compras 
                  son verificadas y registradas en tiempo real. Cada participación en el sorteo 
                  está respaldada por una compra real y verificada.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
