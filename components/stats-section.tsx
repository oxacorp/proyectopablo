
'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users, ShoppingCart, Gift, Crown } from 'lucide-react'

interface CounterProps {
  end: number
  duration?: number
  prefix?: string
  suffix?: string
}

function Counter({ end, duration = 2, prefix = '', suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ triggerOnce: true })

  useEffect(() => {
    if (inView) {
      let start = 0
      const increment = end / (duration * 60)
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 1000 / 60)

      return () => clearInterval(timer)
    }
  }, [inView, end, duration])

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}

const stats = [
  {
    icon: Users,
    label: 'Clientes Registrados',
    value: 1250,
    suffix: '+',
    color: 'text-red-500'
  },
  {
    icon: ShoppingCart,
    label: 'Compras Registradas',
    value: 3480,
    suffix: '+',
    color: 'text-yellow-500'
  },
  {
    icon: Gift,
    label: 'Premios Entregados',
    value: 892,
    suffix: '+',
    color: 'text-red-500'
  },
  {
    icon: Crown,
    label: 'Días para el Gran Premio',
    value: 45,
    suffix: '',
    color: 'text-yellow-500'
  }
]

export function StatsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section ref={ref} className="py-20 avicarnes-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Números que Hablan
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Únete a miles de clientes que ya están participando en nuestro sorteo navideño
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats?.map((stat, index) => {
            const Icon = stat?.icon
            return (
              <motion.div
                key={stat?.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300">
                  <div className="flex justify-center mb-4">
                    {Icon && <Icon className={`w-12 h-12 ${stat?.color} text-white`} />}
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    <Counter
                      end={stat?.value}
                      suffix={stat?.suffix}
                      duration={2.5}
                    />
                  </div>
                  <p className="text-white/80 font-medium">
                    {stat?.label}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              🎄 ¡El tiempo corre!
            </h3>
            <p className="text-white/90 text-lg leading-relaxed">
              Cada día que pasa es una oportunidad menos de ganar. 
              Regístrate hoy y empieza a acumular oportunidades para llevarte 
              el gran premio navideño.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
