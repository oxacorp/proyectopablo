
'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Settings, 
  Crown, 
  Save,
  CheckCircle2,
  AlertTriangle,
  Calendar,
  Gift,
  FileText,
  Image
} from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { motion } from 'framer-motion'

interface ConfiguracionSorteo {
  id: string
  tituloSorteo: string
  nombreSorteo: string
  nombreMarca: string
  logoUrl: string
  fechaInicioSorteo: string
  fechaFinSorteo: string
  fechaValidezSorteo: string
  premioNavidenoTitulo: string
  premioNavidenoDesc: string
  premiosIncluidos: string
  fechaEntregaPremio: string
  sorteoActivo: boolean
}

export function AdminConfiguracionMejorada() {
  const [configuracion, setConfiguracion] = useState<ConfiguracionSorteo | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    cargarConfiguracion()
  }, [])

  const cargarConfiguracion = async () => {
    try {
      const respuesta = await fetch('/api/admin/configuracion')
      if (respuesta.ok) {
        const datos = await respuesta.json()
        setConfiguracion(datos)
      }
    } catch (error) {
      console.error('Error cargando configuración:', error)
      setError('Error al cargar la configuración')
    }
  }

  const actualizarConfiguracion = async () => {
    if (!configuracion) return

    setIsLoading(true)
    setError('')
    
    try {
      const respuesta = await fetch('/api/admin/configuracion', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(configuracion)
      })

      if (respuesta.ok) {
        const datosActualizados = await respuesta.json()
        setConfiguracion(datosActualizados)
        toast({
          title: "✅ Configuración actualizada",
          description: "Los cambios han sido guardados exitosamente y se reflejarán en toda la aplicación"
        })
      } else {
        toast({
          title: "❌ Error",
          description: "No se pudo actualizar la configuración",
          variant: "destructive"
        })
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Error al actualizar configuración')
    } finally {
      setIsLoading(false)
    }
  }

  if (!configuracion) {
    return (
      <div className="text-center py-12">
        <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">Cargando configuración...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Sección de Identidad de Marca */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="shadow-xl border-0 bg-gradient-to-br from-blue-50 to-indigo-100">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center text-2xl">
              <Crown className="w-6 h-6 mr-3" />
              🏷️ Identidad de Marca
            </CardTitle>
            <CardDescription className="text-blue-100 text-lg">
              Configure el nombre y logo que aparecerán en toda la aplicación
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <Alert className="border-blue-200 bg-blue-50">
              <Image className="h-5 w-5 text-blue-600" />
              <AlertDescription className="text-blue-800">
                <strong>💡 Importante:</strong> Estos cambios se reflejarán inmediatamente en el navbar, footer, títulos principales y toda la identidad visual de la aplicación.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-blue-800 font-semibold text-lg">🏪 Nombre de la Marca</Label>
                <Input
                  value={configuracion.nombreMarca || ''}
                  onChange={(e) => setConfiguracion({
                    ...configuracion,
                    nombreMarca: e.target.value
                  })}
                  className="h-12 text-lg border-2 border-blue-200 focus:border-blue-500 font-semibold"
                  placeholder="AVICARNES"
                />
                <p className="text-blue-600 text-sm">
                  Este nombre aparecerá en toda la aplicación
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-blue-800 font-semibold text-lg">🖼️ URL del Logo</Label>
                <Input
                  value={configuracion.logoUrl || ''}
                  onChange={(e) => setConfiguracion({
                    ...configuracion,
                    logoUrl: e.target.value
                  })}
                  className="h-12 text-lg border-2 border-blue-200 focus:border-blue-500"
                  placeholder="/Logo_Avicarnes.png"
                />
                <p className="text-blue-600 text-sm">
                  Ruta del archivo de logo (ej: /Logo_Avicarnes.png)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Sección de Configuración General */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card className="shadow-xl border-0 bg-gradient-to-br from-purple-50 to-pink-100">
          <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center text-2xl">
              <Settings className="w-6 h-6 mr-3" />
              ⚙️ Configuración General del Sorteo
            </CardTitle>
            <CardDescription className="text-purple-100 text-lg">
              Configure los aspectos generales del sorteo navideño
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-purple-800 font-semibold text-lg">🎪 Título Principal</Label>
                <Input
                  value={configuracion.tituloSorteo}
                  onChange={(e) => setConfiguracion({
                    ...configuracion,
                    tituloSorteo: e.target.value
                  })}
                  className="h-12 text-lg border-2 border-purple-200 focus:border-purple-500"
                  placeholder="¡Gran Sorteo Navideño AVICARNES!"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-purple-800 font-semibold text-lg">🏆 Nombre del Sorteo</Label>
                <Input
                  value={configuracion.nombreSorteo}
                  onChange={(e) => setConfiguracion({
                    ...configuracion,
                    nombreSorteo: e.target.value
                  })}
                  className="h-12 text-lg border-2 border-purple-200 focus:border-purple-500"
                  placeholder="Gran Sorteo Navideño"
                />
                <p className="text-purple-600 text-sm">
                  Ej: Gran Sorteo Carnavalero, Gran Sorteo de Año Nuevo, etc.
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-purple-800 font-semibold text-lg">📅 Fecha de Inicio</Label>
                <Input
                  type="date"
                  value={configuracion.fechaInicioSorteo?.split('T')[0] || ''}
                  onChange={(e) => setConfiguracion({
                    ...configuracion,
                    fechaInicioSorteo: e.target.value + 'T00:00:00.000Z'
                  })}
                  className="h-12 text-lg border-2 border-purple-200 focus:border-purple-500"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-purple-800 font-semibold text-lg">📅 Fecha de Finalización</Label>
                <Input
                  type="date"
                  value={configuracion.fechaFinSorteo?.split('T')[0] || ''}
                  onChange={(e) => setConfiguracion({
                    ...configuracion,
                    fechaFinSorteo: e.target.value + 'T23:59:59.000Z'
                  })}
                  className="h-12 text-lg border-2 border-purple-200 focus:border-purple-500"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-purple-50 p-4 rounded-xl border border-purple-200">
              <input
                type="checkbox"
                id="sorteoActivo"
                checked={configuracion.sorteoActivo}
                onChange={(e) => setConfiguracion({
                  ...configuracion,
                  sorteoActivo: e.target.checked
                })}
                className="w-5 h-5 text-purple-600"
              />
              <Label htmlFor="sorteoActivo" className="text-purple-800 font-semibold text-lg cursor-pointer">
                ✅ Sorteo Activo (desmarcar para pausar temporalmente)
              </Label>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Sección del Gran Premio Navideño */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card className="shadow-xl border-0 bg-gradient-to-br from-green-50 to-emerald-100">
          <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center text-2xl">
              <Gift className="w-6 h-6 mr-3" />
              🎄 Gran Premio Navideño
            </CardTitle>
            <CardDescription className="text-green-100 text-lg">
              Configure los detalles del premio principal del sorteo
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-green-800 font-semibold text-lg">🏆 Título del Premio</Label>
                <Input
                  value={configuracion.premioNavidenoTitulo}
                  onChange={(e) => setConfiguracion({
                    ...configuracion,
                    premioNavidenoTitulo: e.target.value
                  })}
                  className="h-12 text-lg border-2 border-green-200 focus:border-green-500"
                  placeholder="Cena Navideña Completa"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-green-800 font-semibold text-lg">📅 Fecha de Entrega</Label>
                <Input
                  type="date"
                  value={configuracion.fechaEntregaPremio?.split('T')[0] || ''}
                  onChange={(e) => setConfiguracion({
                    ...configuracion,
                    fechaEntregaPremio: e.target.value + 'T00:00:00.000Z'
                  })}
                  className="h-12 text-lg border-2 border-green-200 focus:border-green-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-green-800 font-semibold text-lg">📝 Descripción del Premio</Label>
              <Textarea
                value={configuracion.premioNavidenoDesc}
                onChange={(e) => setConfiguracion({
                  ...configuracion,
                  premioNavidenoDesc: e.target.value
                })}
                className="min-h-24 text-lg border-2 border-green-200 focus:border-green-500"
                placeholder="Descripción detallada del gran premio navideño..."
              />
            </div>

            <div className="space-y-2">
              <Label className="text-green-800 font-semibold text-lg">🎁 Premios Incluidos</Label>
              <Textarea
                value={configuracion.premiosIncluidos}
                onChange={(e) => setConfiguracion({
                  ...configuracion,
                  premiosIncluidos: e.target.value
                })}
                className="min-h-32 text-lg border-2 border-green-200 focus:border-green-500"
                placeholder="Pavo Navideño Premium,Pernil Especial,Ensalada Premium..."
              />
              <p className="text-green-600 text-sm">
                💡 Separe cada premio con comas (,) para una mejor presentación
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Botón de Guardar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="text-center"
      >
        <Button
          onClick={actualizarConfiguracion}
          disabled={isLoading}
          size="lg"
          className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 hover:from-green-700 hover:via-blue-700 hover:to-purple-700 text-white px-12 py-4 text-xl font-bold shadow-2xl"
        >
          {isLoading ? (
            <>
              <Settings className="w-6 h-6 mr-3 animate-spin" />
              Guardando Cambios...
            </>
          ) : (
            <>
              <Save className="w-6 h-6 mr-3" />
              💾 Guardar Configuración
            </>
          )}
        </Button>
        
        <Alert className="mt-6 border-green-200 bg-green-50 max-w-2xl mx-auto">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <AlertDescription className="text-green-800">
            <strong>✨ Recuerde:</strong> Después de guardar los cambios, estos se reflejarán inmediatamente en toda la aplicación web. 
            Los usuarios verán el nuevo nombre de marca, logo y configuración del sorteo.
          </AlertDescription>
        </Alert>
      </motion.div>
    </div>
  )
}
