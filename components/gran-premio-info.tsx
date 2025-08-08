
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Crown, Users, Calendar, Trophy, Gift, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface TopClient {
  nombre: string
  totalCompras: number
  valorTotal: number
}

export function GranPremioInfo() {
  const [topClients, setTopClients] = useState<TopClient[]>([])
  const [ref, inView] = useInView({ triggerOnce: true })

  useEffect(() => {
    // Cargar ranking de clientes
    const fetchRanking = async () => {
      try {
        const response = await fetch('/api/ranking')
        if (response.ok) {
          const data = await response.json()
          setTopClients(data?.ranking || [])
        }
      } catch (error) {
        console.error('Error loading ranking:', error)
      }
    }

    fetchRanking()
  }, [])

  const premioItems = [
    {
      icon: '🦃',
      titulo: 'Pavo Navideño Premium',
      descripcion: 'Pavo entero de la más alta calidad, listo para hornear'
    },
    {
      icon: '🍖',
      titulo: 'Pernil Especial',
      descripcion: 'Pernil navideño con condimentos tradicionales'
    },
    {
      icon: '🥗',
      titulo: 'Ensalada Premium',
      descripcion: 'Ingredientes frescos para ensalada navideña'
    },
    {
      icon: '🍞',
      titulo: 'Pan de Jamón',
      descripcion: 'Delicioso pan de jamón tradicional venezolano'
    },
    {
      icon: '🧀',
      titulo: 'Quesos Selectos',
      descripcion: 'Variedad de quesos premium para la cena'
    },
    {
      icon: '🍯',
      titulo: 'Postres Navideños',
      descripción: 'Dulces y postres tradicionales para culminar la cena'
    }
  ]

  return (
    <div className="space-y-12">
      {/* Hero del Gran Premio */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <Card className="border-0 shadow-2xl bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 overflow-hidden">
          {/* Elementos decorativos */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-200/30 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-red-200/30 rounded-full translate-y-12 -translate-x-12"></div>
          
          <CardContent className="relative p-12 text-center">
            <div className="flex justify-center mb-8">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-6 rounded-full shadow-2xl">
                <Crown className="w-16 h-16 text-white" />
              </div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Cena Navideña Completa
            </h2>
            
            <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
              El cliente que acumule el mayor número de compras durante todo el año 
              se llevará una cena navideña completa valorada en más de <span className="font-bold text-green-600">$200</span>
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-lg">
              <div className="flex items-center gap-2 bg-white/70 px-6 py-3 rounded-full">
                <Users className="w-5 h-5 text-orange-600" />
                <span className="font-semibold">Para 5 personas</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 px-6 py-3 rounded-full">
                <Calendar className="w-5 h-5 text-red-600" />
                <span className="font-semibold">Entrega: 23 de Diciembre</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Detalles del Premio */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Card className="border-0 shadow-lg">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-3xl text-gray-900 mb-4">
              🎁 ¿Qué incluye el Gran Premio?
            </CardTitle>
            <CardDescription className="text-lg text-gray-600">
              Una cena navideña completa con los mejores productos de AVICARNES
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {premioItems?.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="text-4xl mb-4">{item?.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item?.titulo}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item?.descripcion}
                  </p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Ranking Actual */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Card className="border-0 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-gray-900 mb-4 flex items-center justify-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-500" />
              Ranking Actual
            </CardTitle>
            <CardDescription className="text-lg text-gray-600">
              Los clientes que van liderando la competencia por el gran premio
            </CardDescription>
          </CardHeader>
          <CardContent>
            {topClients?.length > 0 ? (
              <div className="space-y-4">
                {topClients?.slice(0, 10)?.map((client, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    className={`flex items-center justify-between p-4 rounded-xl ${
                      index === 0 
                        ? 'bg-gradient-to-r from-yellow-100 to-orange-100 border-2 border-yellow-300' 
                        : index === 1
                        ? 'bg-gradient-to-r from-gray-100 to-gray-200 border-2 border-gray-300'
                        : index === 2
                        ? 'bg-gradient-to-r from-orange-100 to-yellow-100 border-2 border-orange-300'
                        : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                        index === 0 
                          ? 'bg-yellow-500 text-white' 
                          : index === 1
                          ? 'bg-gray-500 text-white'
                          : index === 2
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-300 text-gray-700'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {client?.nombre}
                        </h4>
                        <p className="text-sm text-gray-600">
                          Valor total: ${client?.valorTotal?.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        {client?.totalCompras}
                      </div>
                      <div className="text-sm text-gray-600">
                        compras
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">
                  El ranking se actualizará pronto con las primeras compras
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Reglas del Gran Premio */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <Card className="border-0 shadow-lg bg-blue-50">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-900 mb-4 flex items-center justify-center gap-3">
              <Clock className="w-6 h-6 text-blue-600" />
              Reglas del Gran Premio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Período de competencia</h4>
                    <p className="text-gray-600 text-sm">Desde enero hasta el 22 de diciembre de 2024</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Conteo de compras</h4>
                    <p className="text-gray-600 text-sm">Solo compras mayores a $15 califican para el conteo</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Códigos únicos</h4>
                    <p className="text-gray-600 text-sm">Cada código de compra solo cuenta una vez</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Anuncio del ganador</h4>
                    <p className="text-gray-600 text-sm">El 22 de diciembre anunciaremos al ganador</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                    5
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Entrega del premio</h4>
                    <p className="text-gray-600 text-sm">El premio se entregará el 23 de diciembre</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                    6
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Criterio de desempate</h4>
                    <p className="text-gray-600 text-sm">En caso de empate, gana quien tenga mayor valor total</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
