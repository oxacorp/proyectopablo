
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { User, Phone, CreditCard, CheckCircle, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

interface FormData {
  nombre: string
  telefono: string
  cedula: string
  email: string
}

export function RegistroClienteForm() {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    telefono: '',
    cedula: '',
    email: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)
  const { toast } = useToast()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/clientes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        setIsRegistered(true)
        toast({
          title: "¡Registro exitoso!",
          description: "Ya puedes participar en nuestro sorteo navideño.",
        })
      } else {
        toast({
          title: "Error en el registro",
          description: result?.message || "Hubo un problema al registrar tus datos.",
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
              ¡Bienvenido a AVICARNES!
            </h2>
            <p className="text-gray-600 mb-6">
              Tu registro ha sido completado exitosamente. Ahora puedes:
            </p>
            <div className="space-y-3 text-left mb-8">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Registrar tus compras</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Girar la ruleta con el código del día</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Participar por el gran premio navideño</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => window.location.href = '/registro-compra'}
                className="avicarnes-gradient text-white hover:opacity-90"
              >
                Registrar Compra
              </Button>
              <Button
                onClick={() => window.location.href = '/sorteo'}
                variant="outline"
                className="border-red-500 text-red-500 hover:bg-red-50"
              >
                Girar Ruleta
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
          Crear tu cuenta
        </CardTitle>
        <CardDescription className="text-center text-gray-600">
          Ingresa tus datos para participar en el sorteo
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="nombre" className="text-gray-700">
              Nombre completo
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="nombre"
                name="nombre"
                type="text"
                placeholder="Ingresa tu nombre completo"
                value={formData?.nombre}
                onChange={handleInputChange}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="telefono" className="text-gray-700">
              Número de teléfono
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="telefono"
                name="telefono"
                type="tel"
                placeholder="Ej: 0987654321"
                value={formData?.telefono}
                onChange={handleInputChange}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700">
              Correo electrónico
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Ej: correo@ejemplo.com"
                value={formData?.email}
                onChange={handleInputChange}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cedula" className="text-gray-700">
              Cédula de identidad
            </Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="cedula"
                name="cedula"
                type="text"
                placeholder="Ej: 1234567890"
                value={formData?.cedula}
                onChange={handleInputChange}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-800 mb-2">
              🎁 ¡Participa por el Gran Premio Navideño!
            </h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Al registrarte participas automáticamente por los premios de fin de año</li>
              <li>• Puedes girar la ruleta con el código de compra del día</li>
              <li>• Registra tus compras para acumular más oportunidades</li>
              <li>• El cliente con más compras gana el gran premio navideño</li>
            </ul>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full avicarnes-gradient text-white hover:opacity-90 py-3"
          >
            {isLoading ? "Registrando..." : "Crear mi cuenta"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
