
'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { 
  RotateCcw, 
  Gift, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Sparkles,
  Trophy
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface ProductoRuleta {
  id: string
  nombre: string
  tipo: string
  descripcion?: string
  probabilidad: number
}

interface Premio {
  id: string
  nombre: string
  descripcion?: string
}

export function RuletaSorteoMejorada() {
  const [codigoCompra, setCodigoCompra] = useState('')
  const [cedula, setCedula] = useState('')
  const [productos, setProductos] = useState<ProductoRuleta[]>([])
  const [isSpinning, setIsSpinning] = useState(false)
  const [canSpin, setCanSpin] = useState(false)
  const [timeUntilNextSpin, setTimeUntilNextSpin] = useState('')
  const [premio, setPremio] = useState<Premio | null>(null)
  const [rotation, setRotation] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const { toast } = useToast()

  useEffect(() => {
    // Cargar productos de la ruleta
    const fetchProductos = async () => {
      try {
        const response = await fetch('/api/productos-ruleta')
        if (response.ok) {
          const data = await response.json()
          setProductos(data?.productos || [])
        }
      } catch (error) {
        console.error('Error loading productos:', error)
      }
    }

    fetchProductos()
  }, [])

  const checkCanSpin = async () => {
    if (!codigoCompra || !cedula) {
      toast({
        title: "Datos incompletos",
        description: "Por favor ingresa tu cédula y el código del día.",
        variant: "destructive"
      })
      return
    }

    try {
      const response = await fetch(`/api/participacion/verificar-codigo?codigo=${codigoCompra}&cedula=${cedula}`)
      const data = await response.json()
      
      setCanSpin(data?.canSpin || false)
      setTimeUntilNextSpin(data?.timeUntilNext || '')
      
      if (!data?.canSpin) {
        toast({
          title: "No puedes participar",
          description: data?.message || "Código inválido o ya participaste hoy.",
          variant: "destructive"
        })
      } else {
        toast({
          title: "¡Datos verificados!",
          description: "Puedes girar la ruleta ahora.",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo verificar los datos.",
        variant: "destructive"
      })
    }
  }

  const spinRuleta = async () => {
    if (!codigoCompra || !cedula) {
      toast({
        title: "Datos requeridos",
        description: "Por favor ingresa tu cédula y el código del día para participar.",
        variant: "destructive"
      })
      return
    }

    if (!canSpin) {
      await checkCanSpin()
      return
    }

    setIsSpinning(true)
    setPremio(null)

    try {
      const response = await fetch('/api/participacion/girar-con-codigo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ codigo: codigoCompra, cedula: cedula }),
      })

      const result = await response.json()

      if (response.ok) {
        // Calcular el índice ganador basado en el premio recibido
        const ganadorIndex = productos.findIndex(p => p.id === result?.premio?.id) || 0
        setSelectedIndex(ganadorIndex)
        
        // Simular rotación de la ruleta - calculamos para que pare en el sector correcto
        const spins = Math.floor(Math.random() * 5) + 5 // 5-10 vueltas completas
        const sectorAngle = 360 / Math.max(productos.length, 1)
        const targetAngle = (360 - (ganadorIndex * sectorAngle)) + (sectorAngle / 2)
        const finalRotation = (spins * 360) + targetAngle
        
        setRotation(finalRotation)

        // Mostrar resultado después de la animación
        setTimeout(() => {
          setPremio(result?.premio)
          setCanSpin(false)
          toast({
            title: "¡Felicitaciones!",
            description: `Has ganado: ${result?.premio?.nombre}`,
          })
        }, 4000)
      } else {
        toast({
          title: "Error en el sorteo",
          description: result?.message || "Hubo un problema con el sorteo.",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error de conexión",
        description: "No se pudo completar el sorteo. Intenta nuevamente.",
        variant: "destructive"
      })
    } finally {
      setTimeout(() => {
        setIsSpinning(false)
      }, 4000)
    }
  }

  // Genera colores dinámicamente basándose en la imagen de referencia
  const generateColors = (count: number) => {
    const baseColors = [
      '#dc2626', // rojo
      '#f59e0b', // amarillo/naranja  
      '#10b981', // verde
      '#3b82f6', // azul
      '#8b5cf6', // púrpura
      '#ef4444', // rojo claro
      '#f97316', // naranja
      '#22c55e'  // verde claro
    ]
    
    const colors = []
    for (let i = 0; i < count; i++) {
      colors.push(baseColors[i % baseColors.length])
    }
    return colors
  }

  const colors = generateColors(productos.length)
  const sectorAngle = 360 / Math.max(productos.length, 1)

  return (
    <div className="space-y-8">
      {/* Formulario de participación */}
      <Card className="border-0 shadow-2xl bg-gradient-to-br from-white to-red-50">
        <CardHeader className="text-center bg-gradient-to-r from-red-600 to-yellow-500 text-white rounded-t-lg">
          <CardTitle className="text-3xl font-bold flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8 text-yellow-200" />
            ¡PARTICIPA EN EL SORTEO!
            <Sparkles className="w-8 h-8 text-yellow-200" />
          </CardTitle>
          <CardDescription className="text-red-100 text-lg font-medium">
            Ingresa el código del día para participar en la ruleta AVICARNES
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="cedula" className="text-gray-800 font-semibold mb-3 block text-lg">
                📋 Número de cédula
              </Label>
              <Input
                id="cedula"
                type="text"
                placeholder="V-12345678"
                value={cedula}
                onChange={(e) => setCedula(e.target.value)}
                disabled={isSpinning}
                className="h-12 text-lg border-2 border-gray-300 focus:border-red-500"
              />
            </div>
            <div>
              <Label htmlFor="codigoCompra" className="text-gray-800 font-semibold mb-3 block text-lg">
                🔑 Código del día
              </Label>
              <Input
                id="codigoCompra"
                type="text"
                placeholder="AVIC240825"
                value={codigoCompra}
                onChange={(e) => setCodigoCompra(e.target.value.toUpperCase())}
                disabled={isSpinning}
                className="h-12 text-lg border-2 border-gray-300 focus:border-red-500"
              />
            </div>
          </div>
          
          <div className="flex justify-center mt-8">
            <Button
              onClick={checkCanSpin}
              disabled={!codigoCompra || !cedula || isSpinning}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 text-lg font-semibold shadow-lg"
            >
              <CheckCircle className="w-6 h-6 mr-3" />
              Verificar y Habilitar Ruleta
            </Button>
          </div>

          {!canSpin && timeUntilNextSpin && (
            <div className="bg-yellow-100 border-2 border-yellow-400 rounded-xl p-6 flex items-center gap-4 mt-6">
              <AlertCircle className="w-8 h-8 text-yellow-600 flex-shrink-0" />
              <div>
                <p className="text-yellow-800 font-bold text-lg">
                  Código no válido o inactivo
                </p>
                <p className="text-yellow-700">
                  Solicita el código del día al personal de AVICARNES para participar
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Ruleta Mejorada */}
      <Card className="border-0 shadow-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <CardContent className="p-12">
          <div className="flex flex-col items-center space-y-10">
            
            {/* Título decorativo */}  
            <div className="text-center">
              <h2 className="text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
                <Trophy className="w-10 h-10 text-yellow-400" />
                RULETA AVICARNES
                <Trophy className="w-10 h-10 text-yellow-400" />
              </h2>
              <p className="text-yellow-200 text-xl">¡Gira y gana increíbles premios!</p>
            </div>

            {/* Ruleta visual mejorada */}
            <div className="relative">
              {/* Aro exterior decorativo */}
              <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-yellow-400 via-red-500 to-blue-600 p-2 animate-pulse">
                <div className="rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 p-2">
                  <div className="rounded-full bg-black p-2">
                    {/* Ruleta principal */}
                    <motion.div
                      className="ruleta-wheel w-96 h-96 rounded-full relative overflow-hidden shadow-2xl"
                      style={{ 
                        background: productos.length > 0 
                          ? `conic-gradient(${productos.map((producto, i) => 
                              `${colors[i]} ${i * sectorAngle}deg ${(i + 1) * sectorAngle}deg`
                            ).join(', ')})` 
                          : 'conic-gradient(#dc2626 0deg 360deg)'
                      }}
                      animate={{ rotate: rotation }}
                      transition={{ 
                        duration: 4, 
                        ease: "easeOut",
                        type: "tween"
                      }}
                    >
                      {/* Centro de la ruleta con logo AVICARNES */}
                      <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-yellow-400">
                          <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-yellow-500 rounded-full flex items-center justify-center relative">
                            <div className="text-center">
                              <div className="text-white font-bold text-sm leading-tight">
                                AVICARNES
                              </div>
                              <div className="text-yellow-200 font-medium text-xs">
                                SORTEO
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Sectores con texto mejorados */}
                      {productos.map((producto, index) => {
                        const angle = sectorAngle * index
                        const textAngle = angle + sectorAngle / 2
                        const isSelected = index === selectedIndex && !isSpinning
                        const fontSize = Math.max(8, Math.min(14, 100 / productos.length))
                        const textRadius = Math.min(140, 180 - productos.length * 5)
                        
                        return (
                          <div
                            key={producto.id}
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              transform: `rotate(${textAngle}deg)`,
                              transformOrigin: 'center',
                            }}
                          >
                            {/* Línea divisoria mejorada */}
                            <div 
                              className="absolute left-1/2 top-0 w-px h-1/2 bg-white/40 shadow-sm"
                              style={{ 
                                transformOrigin: 'bottom',
                                transform: 'translateX(-50%)'
                              }}
                            />
                            
                            {/* Contenedor de texto optimizado */}
                            <div 
                              className={`absolute left-1/2 text-center font-bold text-white transition-all duration-300 ${
                                isSelected ? 'drop-shadow-lg scale-110' : 'drop-shadow-md'
                              }`}
                              style={{ 
                                top: `${Math.max(25, 40 - productos.length)}px`,
                                transform: `translateX(-50%) rotate(-${textAngle}deg)`,
                                fontSize: `${fontSize}px`,
                                width: `${Math.max(80, 140 - productos.length * 3)}px`,
                                textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                                lineHeight: '1.1'
                              }}
                            >
                              {/* Fondo semitransparente para mejor legibilidad */}
                              <div className={`
                                bg-black/30 backdrop-blur-sm rounded-lg px-2 py-1 border border-white/20
                                ${isSelected ? 'bg-white/20 border-white/40' : ''}
                              `}>
                                {/* Número identificador del premio */}
                                <div className="text-center mb-1">
                                  <span className={`
                                    inline-block w-6 h-6 rounded-full text-black font-bold text-xs leading-6
                                    ${isSelected ? 'bg-yellow-300 animate-pulse' : 'bg-white'}
                                  `}>
                                    {index + 1}
                                  </span>
                                </div>
                                <div className="font-extrabold leading-tight">
                                  {producto.nombre.length > 15 
                                    ? producto.nombre.substring(0, 12) + '...' 
                                    : producto.nombre}
                                </div>
                                {producto.tipo !== 'PRODUCTO' && (
                                  <div 
                                    className="text-xs opacity-90 font-medium mt-0.5"
                                    style={{ 
                                      fontSize: `${Math.max(6, fontSize - 2)}px` 
                                    }}
                                  >
                                    {producto.tipo === 'DESCUENTO' ? '💰 DESC' : 
                                     producto.tipo === 'CUPON' ? '🎫 CUPÓN' : producto.tipo}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Icono decorativo según el tipo */}
                            <div 
                              className="absolute left-1/2 text-center"
                              style={{ 
                                top: `${Math.max(80, 120 - productos.length * 2)}px`,
                                transform: `translateX(-50%) rotate(-${textAngle}deg)`,
                                fontSize: `${Math.max(12, fontSize + 4)}px`
                              }}
                            >
                              {producto.tipo === 'PRODUCTO' ? '🥩' : 
                               producto.tipo === 'DESCUENTO' ? '💰' : '🎁'}
                            </div>
                          </div>
                        )
                      })}

                      {/* Marcadores alrededor del borde */}
                      {Array.from({ length: productos.length }).map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-8 bg-white/60"
                          style={{
                            top: '4px',
                            left: '50%',
                            transformOrigin: 'bottom center',
                            transform: `translateX(-50%) rotate(${i * sectorAngle}deg)`
                          }}
                        />
                      ))}
                    </motion.div>
                  </div>
                </div>
              </div>
              
              {/* Flecha indicadora mejorada y llamativa */}
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20">
                <div className="relative">
                  {/* Flecha principal con sombra */}
                  <div className="w-0 h-0 border-l-8 border-r-8 border-b-16 border-l-transparent border-r-transparent border-b-red-600 drop-shadow-2xl filter"></div>
                  
                  {/* Efecto de brillo */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-6 border-r-6 border-b-12 border-l-transparent border-r-transparent border-b-yellow-400"></div>
                  
                  {/* Base de la flecha */}
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-3 h-10 bg-gradient-to-b from-red-600 to-red-800 rounded-b-full shadow-lg"></div>
                  
                  {/* Indicador de texto */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    GANADOR
                  </div>
                </div>
              </div>
            </div>

            {/* Botón de girar mejorado */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={spinRuleta}
                disabled={!canSpin || isSpinning || !cedula || !codigoCompra}
                size="lg"
                className="bg-gradient-to-r from-red-600 via-yellow-500 to-red-600 hover:from-red-700 hover:via-yellow-600 hover:to-red-700 text-white px-12 py-6 text-2xl font-bold shadow-2xl border-4 border-yellow-300 transition-all duration-300"
              >
                {isSpinning ? (
                  <>
                    <RotateCcw className="w-8 h-8 mr-3 animate-spin" />
                    GIRANDO...
                  </>
                ) : canSpin ? (
                  <>
                    <Gift className="w-8 h-8 mr-3" />
                    ¡GIRAR RULETA!
                  </>
                ) : (
                  <>
                    <Gift className="w-8 h-8 mr-3" />
                    VERIFICA TUS DATOS
                  </>
                )}
              </Button>
            </motion.div>

            {/* Contador dinámico de premios */}
            <div className="text-center">
              <p className="text-white text-lg">
                🎁 <span className="font-bold text-yellow-400">{productos.length}</span> premios disponibles
              </p>
              <p className="text-gray-300 text-sm">¡Cada giro es una nueva oportunidad!</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resultado del premio mejorado */}
      <AnimatePresence>
        {premio && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -100 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          >
            <Card className="border-0 shadow-2xl bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-500/20"></div>
              <CardContent className="relative p-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", bounce: 0.6 }}
                  className="flex justify-center mb-8"
                >
                  <div className="bg-gradient-to-br from-green-400 to-emerald-600 p-6 rounded-full shadow-xl">
                    <Gift className="w-16 h-16 text-white" />
                  </div>
                </motion.div>
                
                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-5xl font-bold text-gray-900 mb-6"
                >
                  🎉 ¡FELICITACIONES! 🎉
                </motion.h2>
                
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-2xl text-gray-700 mb-3"
                >
                  Has ganado:
                </motion.p>
                
                <motion.h3 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="text-4xl font-bold text-green-600 mb-6 bg-white/70 rounded-2xl p-4 shadow-lg"
                >
                  🏆 {premio.nombre} 🏆
                </motion.h3>
                
                {premio.descripcion && (
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.1 }}
                    className="text-xl text-gray-600 mb-8"
                  >
                    {premio.descripcion}
                  </motion.p>
                )}
                
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-6 max-w-2xl mx-auto shadow-xl"
                >
                  <p className="text-lg font-semibold mb-2">
                    📞 ¡IMPORTANTE! 📞
                  </p>
                  <p className="text-base">
                    Presenta tu cédula <strong>{cedula}</strong> en cualquiera de nuestras sucursales AVICARNES para reclamar tu premio.
                  </p>
                  <p className="text-sm mt-2 opacity-90">
                    * Premio válido por 30 días a partir de hoy
                  </p>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Información de premios mejorada */}
      <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-gray-50">
        <CardHeader className="bg-gradient-to-r from-red-600 to-yellow-500 text-white rounded-t-lg">
          <CardTitle className="text-2xl font-bold flex items-center justify-center gap-3">
            <Gift className="w-7 h-7" />
            🎁 PREMIOS DISPONIBLES EN LA RULETA 🎁
            <Gift className="w-7 h-7" />
          </CardTitle>
          <CardDescription className="text-red-100 text-center text-lg">
            Estos son todos los increíbles premios que puedes ganar
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map((producto, index) => (
              <motion.div
                key={producto.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-lg border-2 border-transparent hover:border-red-200 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-start space-x-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0"
                    style={{ backgroundColor: colors[index % colors.length] }}
                  >
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-lg mb-2">
                      {producto.nombre}
                    </h4>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        producto.tipo === 'PRODUCTO' ? 'bg-blue-100 text-blue-800' :
                        producto.tipo === 'DESCUENTO' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {producto.tipo}
                      </span>
                    </div>
                    {producto.descripcion && (
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {producto.descripcion}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {productos.length === 0 && (
            <div className="text-center py-12">
              <Gift className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">
                No hay premios configurados en este momento.
              </p>
              <p className="text-gray-400">
                El administrador debe agregar premios a la ruleta.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
