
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
  Sparkles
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

export function RuletaSorteo() {
  const [codigoCompra, setCodigoCompra] = useState('')
  const [cedula, setCedula] = useState('')
  const [productos, setProductos] = useState<ProductoRuleta[]>([])
  const [isSpinning, setIsSpinning] = useState(false)
  const [canSpin, setCanSpin] = useState(false)
  const [timeUntilNextSpin, setTimeUntilNextSpin] = useState('')
  const [premio, setPremio] = useState<Premio | null>(null)
  const [rotation, setRotation] = useState(0)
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
        // Simular rotación de la ruleta
        const spins = Math.floor(Math.random() * 5) + 5 // 5-10 vueltas
        const finalRotation = rotation + (spins * 360) + Math.random() * 360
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

  const colors = ['#dc2626', '#fbbf24', '#dc2626', '#fbbf24', '#dc2626', '#fbbf24']

  return (
    <div className="space-y-8">
      {/* Formulario de participación */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-gray-900 flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-500" />
            Participar en el Sorteo
          </CardTitle>
          <CardDescription>
            Ingresa el código de compra del día para participar en la ruleta
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cedula" className="text-gray-700 mb-2 block">
                Número de cédula
              </Label>
              <Input
                id="cedula"
                type="text"
                placeholder="Ingresa tu cédula"
                value={cedula}
                onChange={(e) => setCedula(e.target.value)}
                disabled={isSpinning}
              />
            </div>
            <div>
              <Label htmlFor="codigoCompra" className="text-gray-700 mb-2 block">
                Código del día
              </Label>
              <Input
                id="codigoCompra"
                type="text"
                placeholder="Código del día"
                value={codigoCompra}
                onChange={(e) => setCodigoCompra(e.target.value)}
                disabled={isSpinning}
              />
            </div>
          </div>
          
          <div className="flex justify-center">
            <Button
              onClick={checkCanSpin}
              disabled={!codigoCompra || !cedula || isSpinning}
              variant="outline"
              className="border-red-500 text-red-500 hover:bg-red-50"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Verificar y Habilitar Ruleta
            </Button>
          </div>

          {!canSpin && timeUntilNextSpin && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="text-yellow-800 font-medium">
                  Código no válido o inactivo
                </p>
                <p className="text-yellow-700 text-sm">
                  Solicita el código del día al personal de AVICARNES
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Ruleta */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-8">
          <div className="flex flex-col items-center space-y-8">
            {/* Ruleta visual */}
            <div className="relative">
              <div className="ruleta-container">
                <motion.div
                  className="ruleta-wheel w-80 h-80 rounded-full border-8 border-gray-800 relative overflow-hidden"
                  style={{ 
                    background: `conic-gradient(${colors.map((color, i) => 
                      `${color} ${i * (360 / colors.length)}deg ${(i + 1) * (360 / colors.length)}deg`
                    ).join(', ')})` 
                  }}
                  animate={{ rotate: rotation }}
                  transition={{ 
                    duration: 4, 
                    ease: "easeOut",
                    type: "tween"
                  }}
                >
                  {/* Sectores de la ruleta */}
                  {productos?.slice(0, 6)?.map((producto, index) => {
                    const angle = (360 / 6) * index
                    return (
                      <div
                        key={producto?.id}
                        className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm"
                        style={{
                          transform: `rotate(${angle + 30}deg)`,
                          transformOrigin: 'center',
                        }}
                      >
                        <div 
                          className="bg-black/20 px-2 py-1 rounded"
                          style={{ transform: 'translateY(-120px)' }}
                        >
                          {producto?.nombre}
                        </div>
                      </div>
                    )
                  })}
                </motion.div>
              </div>
              
              {/* Flecha indicadora */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
                <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-gray-800"></div>
              </div>
            </div>

            {/* Botón de girar */}
            <Button
              onClick={spinRuleta}
              disabled={!canSpin || isSpinning || !cedula || !codigoCompra}
              size="lg"
              className="avicarnes-gradient text-white hover:opacity-90 px-8 py-4 text-lg"
            >
              {isSpinning ? (
                <>
                  <RotateCcw className="w-6 h-6 mr-2 animate-spin" />
                  Girando...
                </>
              ) : canSpin ? (
                <>
                  <Gift className="w-6 h-6 mr-2" />
                  Girar Ruleta
                </>
              ) : (
                <>
                  <Gift className="w-6 h-6 mr-2" />
                  Verifica tus datos primero
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resultado del premio */}
      <AnimatePresence>
        {premio && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <Card className="border-0 shadow-lg bg-gradient-to-r from-green-50 to-emerald-50">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-6">
                  <div className="bg-green-100 p-4 rounded-full">
                    <Gift className="w-12 h-12 text-green-600" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  🎉 ¡Felicitaciones!
                </h2>
                <p className="text-xl text-gray-700 mb-2">
                  Has ganado:
                </p>
                <h3 className="text-2xl font-bold text-green-600 mb-4">
                  {premio?.nombre}
                </h3>
                {premio?.descripcion && (
                  <p className="text-gray-600 mb-6">
                    {premio?.descripcion}
                  </p>
                )}
                <div className="bg-white/50 rounded-lg p-4 max-w-md mx-auto">
                  <p className="text-sm text-gray-600">
                    📞 Presenta tu cédula en cualquiera de nuestras sucursales para reclamar tu premio.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Información de premios */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl text-gray-900">
            🎁 Premios Disponibles
          </CardTitle>
          <CardDescription>
            Estos son los premios que puedes ganar en la ruleta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {productos?.map((producto) => (
              <div
                key={producto?.id}
                className="bg-gray-50 rounded-lg p-4 flex items-center space-x-3"
              >
                <Gift className="w-8 h-8 text-red-500 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {producto?.nombre}
                  </h4>
                  {producto?.descripcion && (
                    <p className="text-sm text-gray-600">
                      {producto?.descripcion}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
