
'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { ShoppingCart, DollarSign, MessageCircle, MapPin, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

interface FormData {
  cedula: string
  codigoDiario: string
  valor: string
  canal: string
  sucursalId: string
}

interface Sucursal {
  id: string
  nombre: string
  direccion: string
}

export function RegistroCompraForm() {
  const [formData, setFormData] = useState<FormData>({
    cedula: '',
    codigoDiario: '',
    valor: '',
    canal: '',
    sucursalId: ''
  })
  const [sucursales, setSucursales] = useState<Sucursal[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    // Cargar sucursales
    const fetchSucursales = async () => {
      try {
        const response = await fetch('/api/sucursales')
        if (response.ok) {
          const data = await response.json()
          setSucursales(data?.sucursales || [])
        }
      } catch (error) {
        console.error('Error loading sucursales:', error)
      }
    }

    fetchSucursales()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSelectChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Validar valor mínimo
    const valor = parseFloat(formData?.valor)
    if (valor < 15) {
      toast({
        title: "Valor insuficiente",
        description: "El valor mínimo de compra debe ser $15.",
        variant: "destructive"
      })
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch('/api/compras', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          valor: valor,
          sucursalId: formData?.canal === 'SUCURSAL' ? formData?.sucursalId : null
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setIsRegistered(true)
        toast({
          title: "¡Compra registrada!",
          description: "Tu compra ha sido registrada exitosamente.",
        })
      } else {
        toast({
          title: "Error en el registro",
          description: result?.message || "Hubo un problema al registrar la compra.",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error de conexión",
        description: "No se pudo completar el registro. Intenta nuevamente.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (isRegistered) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-0 shadow-lg">
          <CardContent className="p-8 text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-green-100 p-4 rounded-full">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              ¡Compra Registrada!
            </h2>
            <p className="text-gray-600 mb-6">
              Tu compra ha sido registrada exitosamente. Ahora tienes más oportunidades de ganar en nuestro sorteo.
            </p>
            <div className="space-y-3 text-left mb-8">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Compra verificada y registrada</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Oportunidades acumuladas para el gran premio</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Listo para participar en la ruleta</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => window.location.href = '/sorteo'}
                className="avicarnes-gradient text-white hover:opacity-90"
              >
                Girar Ruleta
              </Button>
              <Button
                onClick={() => setIsRegistered(false)}
                variant="outline"
                className="border-red-500 text-red-500 hover:bg-red-50"
              >
                Registrar Otra Compra
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="pb-6">
        <CardTitle className="text-2xl text-center text-gray-900">
          Registrar Compra
        </CardTitle>
        <CardDescription className="text-center text-gray-600">
          Ingresa los datos de tu compra para acumular oportunidades
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="cedula" className="text-gray-700">
              Cédula de identidad
            </Label>
            <div className="relative">
              <ShoppingCart className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="cedula"
                name="cedula"
                type="text"
                placeholder="Ingresa tu cédula"
                value={formData?.cedula}
                onChange={handleInputChange}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="codigoDiario" className="text-gray-700">
              Código del día <span className="text-red-500">(Proporcionado por el vendedor)</span>
            </Label>
            <div className="relative">
              <ShoppingCart className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="codigoDiario"
                name="codigoDiario"
                type="text"
                placeholder="Código válido solo para hoy"
                value={formData?.codigoDiario}
                onChange={handleInputChange}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="valor" className="text-gray-700">
              Valor de la compra
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="valor"
                name="valor"
                type="number"
                step="0.01"
                min="15"
                placeholder="Mínimo $15.00"
                value={formData?.valor}
                onChange={handleInputChange}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="canal" className="text-gray-700">
              Canal de compra
            </Label>
            <Select value={formData?.canal} onValueChange={(value) => handleSelectChange('canal', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona el canal de compra" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="WHATSAPP">
                  <div className="flex items-center space-x-2">
                    <MessageCircle className="w-4 h-4 text-green-500" />
                    <span>WhatsApp</span>
                  </div>
                </SelectItem>
                <SelectItem value="SUCURSAL">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <span>Sucursal Física</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {formData?.canal === 'SUCURSAL' && (
            <div className="space-y-2">
              <Label htmlFor="sucursal" className="text-gray-700">
                Sucursal
              </Label>
              <Select value={formData?.sucursalId} onValueChange={(value) => handleSelectChange('sucursalId', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona la sucursal" />
                </SelectTrigger>
                <SelectContent>
                  {sucursales?.map((sucursal) => (
                    <SelectItem key={sucursal?.id} value={sucursal?.id || 'default'}>
                      <div>
                        <div className="font-medium">{sucursal?.nombre}</div>
                        <div className="text-xs text-gray-500">{sucursal?.direccion}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h4 className="font-semibold text-red-800 mb-2">
              ⚠️ Información importante
            </h4>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• <strong>Código del día:</strong> Es el código único válido para el día de hoy</li>
              <li>• Todos los clientes pueden usar el mismo código del día</li>
              <li>• El valor mínimo de compra debe ser $15</li>
              <li>• Solo puedes registrar compras el mismo día con el código válido</li>
              <li>• Más compras = más oportunidades para el gran premio navideño</li>
            </ul>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full avicarnes-gradient text-white hover:opacity-90 py-3"
          >
            {isLoading ? "Registrando..." : "Registrar Compra"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
