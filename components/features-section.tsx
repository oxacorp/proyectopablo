
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import { 
  Users, 
  ShoppingCart, 
  Gift, 
  Crown, 
  QrCode, 
  Settings,
  CheckCircle,
  Clock
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Users,
    title: 'Registro Simple',
    description: 'Regístrate fácilmente con tu nombre, teléfono y cédula para participar en nuestro sorteo navideño.',
    color: 'text-red-500',
    href: '/registro-cliente'
  },
  {
    icon: ShoppingCart,
    title: 'Registra tus Compras',
    description: 'Ingresa el código de tus compras mayores a $15 y acumula oportunidades de ganar. Solo válido el mismo día de compra.',
    color: 'text-yellow-500',
    href: '/registro-compra'
  },
  {
    icon: Gift,
    title: 'Ruleta de Premios',
    description: 'Gira nuestra ruleta cada 24 horas y gana productos frescos, descuentos y cupones especiales.',
    color: 'text-red-500',
    href: '/sorteo'
  },
  {
    icon: Crown,
    title: 'Gran Premio Navideño',
    description: 'El cliente con más compras del año se lleva la cena navideña completa para 5 personas.',
    color: 'text-yellow-500',
    href: '/gran-premio'
  },
  {
    icon: QrCode,
    title: 'Código QR',
    description: 'Escanea nuestro código QR desde cualquiera de nuestras sucursales para acceder rápidamente.',
    color: 'text-red-500',
    href: '/qr-code'
  },
  {
    icon: CheckCircle,
    title: 'Compras Verificadas',
    description: 'Todas las compras son verificadas para garantizar la transparencia del sorteo.',
    color: 'text-yellow-500',
    href: '/compras-verificadas'
  }
]

export function FeaturesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¿Cómo Participar?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Participa en nuestro sorteo navideño de manera fácil y transparente
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature, index) => {
            const Icon = feature?.icon
            return (
              <motion.div
                key={feature?.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href={feature?.href || '#'}>
                  <Card className="h-full hover:shadow-lg hover:scale-105 transition-all duration-300 border-0 shadow-md cursor-pointer group">
                    <CardHeader className="text-center pb-4">
                      <div className="flex justify-center mb-4">
                        <div className="bg-gray-100 group-hover:bg-red-50 p-3 rounded-full transition-colors duration-300">
                          {Icon && <Icon className={`w-8 h-8 ${feature?.color} group-hover:scale-110 transition-transform duration-300`} />}
                        </div>
                      </div>
                      <CardTitle className="text-xl text-gray-900 group-hover:text-red-600 transition-colors duration-300">
                        {feature?.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                        {feature?.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Reglas del Sorteo
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Una vez cada 24 horas</h4>
                  <p className="text-gray-600 text-sm">Cada cliente puede girar la ruleta una vez por día</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <ShoppingCart className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Compra mínima $15</h4>
                  <p className="text-gray-600 text-sm">Solo compras mayores a $15 califican para el sorteo</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Códigos únicos</h4>
                  <p className="text-gray-600 text-sm">Cada código de compra solo puede usarse una vez</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Crown className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Gran premio anual</h4>
                  <p className="text-gray-600 text-sm">El cliente con más compras gana la cena navideña</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
