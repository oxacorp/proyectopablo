
'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Gift, Sparkles, Crown } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface ConfiguracionSorteo {
  tituloSorteo: string
  fechaValidezSorteo: string
}

export function HeroSection() {
  const [configuracion, setConfiguracion] = useState<ConfiguracionSorteo>({
    tituloSorteo: "¡Gran Sorteo Navideño AVICARNES!",
    fechaValidezSorteo: "31 de diciembre de 2024"
  })

  useEffect(() => {
    const fetchConfiguracion = async () => {
      try {
        const response = await fetch('/api/configuracion-publica')
        if (response.ok) {
          const data = await response.json()
          if (data) {
            setConfiguracion({
              tituloSorteo: data.tituloSorteo || "¡Gran Sorteo Navideño AVICARNES!",
              fechaValidezSorteo: new Date(data.fechaValidezSorteo).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              }) || "31 de diciembre de 2024"
            })
          }
        }
      } catch (error) {
        console.error('Error loading configuracion:', error)
      }
    }

    fetchConfiguracion()
  }, [])
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 avicarnes-gradient opacity-90"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-4 rounded-full float-animation">
              <Crown className="w-12 h-12 text-yellow-300" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="block text-yellow-300">{configuracion.tituloSorteo}</span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Participa ahora y gana increíbles premios. ¡Cada compra te acerca más a llevarte el gran premio navideño!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/registro-cliente">
              <Button
                size="lg"
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 text-lg avicarnes-glow"
              >
                <Gift className="w-6 h-6 mr-2" />
                Registrarme Ahora
              </Button>
            </Link>
            
            <Link href="/sorteo">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 text-lg"
              >
                <Sparkles className="w-6 h-6 mr-2" />
                Girar Ruleta
              </Button>
            </Link>
          </div>

          <motion.div
            className="mt-12 text-sm text-white/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <p>✨ Sorteo válido hasta el {configuracion.fechaValidezSorteo}</p>
            <p>🎁 Una participación cada 24 horas por cliente registrado</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
