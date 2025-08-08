

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  Settings, 
  Key, 
  Gift, 
  Plus, 
  Trash2, 
  Clock,
  Shield,
  Download,
  Edit3,
  Save,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Users,
  ShoppingCart,
  DollarSign
} from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { toast } from '@/hooks/use-toast'
import { AdminConfiguracionMejorada } from '@/components/admin-configuracion-mejorada'

interface CodigoDiario {
  id: string
  codigo: string
  fecha: string
  activo: boolean
}

interface ProductoRuleta {
  id: string
  nombre: string
  tipo: 'PRODUCTO' | 'DESCUENTO' | 'CUPON'
  descripcion?: string
  precio?: number
  activo: boolean
  probabilidad: number
}

interface Cliente {
  id: string
  nombre: string
  telefono: string
  cedula: string
  email?: string
  fechaCreacion: string
  compras: number
}

interface Compra {
  id: string
  codigo: string
  valor: number
  clienteNombre: string
  clienteCedula: string
  fechaCreacion: string
  verificada: boolean
}

export default function AdminPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  
  // Estados para los datos
  const [codigosDiarios, setCodigosDiarios] = useState<CodigoDiario[]>([])
  const [productosRuleta, setProductosRuleta] = useState<ProductoRuleta[]>([])
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [compras, setCompras] = useState<Compra[]>([])
  
  // Estados para formularios
  const [nuevoCodigo, setNuevoCodigo] = useState('')
  const [nuevoProducto, setNuevoProducto] = useState<{
    nombre: string
    tipo: 'PRODUCTO' | 'DESCUENTO' | 'CUPON'
    descripcion: string
    precio: number
    probabilidad: number
  }>({
    nombre: '',
    tipo: 'PRODUCTO',
    descripcion: '',
    precio: 0,
    probabilidad: 1.0
  })

  // Estado para edición de productos
  const [productoEditando, setProductoEditando] = useState<ProductoRuleta | null>(null)
  const [dialogEditOpen, setDialogEditOpen] = useState(false)

  useEffect(() => {
    // Cargar datos iniciales si está autenticado
    if (isAuthenticated) {
      cargarDatos()
    }
  }, [isAuthenticated])

  const handleLogin = async () => {
    setIsLoading(true)
    try {
      // Verificar contraseña con la API
      const response = await fetch('/api/admin/verificar-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })

      if (response.ok) {
        setIsAuthenticated(true)
        setError('')
        await cargarDatos()
      } else {
        setError('Clave incorrecta')
      }
    } catch (error) {
      console.error('Error al verificar contraseña:', error)
      setError('Error de conexión')
    } finally {
      setIsLoading(false)
    }
  }

  const cargarDatos = async () => {
    setIsLoading(true)
    try {
      // Cargar códigos diarios
      const respuestaCodigos = await fetch('/api/admin/codigos-diarios')
      if (respuestaCodigos.ok) {
        const datos = await respuestaCodigos.json()
        setCodigosDiarios(datos)
      }

      // Cargar productos de la ruleta
      const respuestaProductos = await fetch('/api/admin/productos-ruleta')
      if (respuestaProductos.ok) {
        const datos = await respuestaProductos.json()
        setProductosRuleta(datos)
      }

      // Cargar clientes
      const respuestaClientes = await fetch('/api/admin/clientes')
      if (respuestaClientes.ok) {
        const datos = await respuestaClientes.json()
        setClientes(datos)
      }

      // Cargar compras
      const respuestaCompras = await fetch('/api/admin/compras')
      if (respuestaCompras.ok) {
        const datos = await respuestaCompras.json()
        setCompras(datos)
      }
    } catch (error) {
      console.error('Error cargando datos:', error)
      toast({
        title: "Error",
        description: "No se pudieron cargar los datos",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const generarCodigoDiario = async () => {
    if (!nuevoCodigo.trim()) {
      setError('Ingrese un código válido')
      return
    }

    setIsLoading(true)
    try {
      const respuesta = await fetch('/api/admin/codigos-diarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codigo: nuevoCodigo })
      })

      if (respuesta.ok) {
        toast({
          title: "✅ Éxito",
          description: "Código diario generado y activado inmediatamente"
        })
        setNuevoCodigo('')
        await cargarDatos()
      } else {
        const error = await respuesta.json()
        setError(error.message || 'Error al generar código')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Error de conexión')
    } finally {
      setIsLoading(false)
    }
  }

  const agregarProductoRuleta = async () => {
    if (!nuevoProducto.nombre.trim()) {
      setError('Ingrese un nombre para el producto')
      return
    }

    setIsLoading(true)
    try {
      const respuesta = await fetch('/api/admin/productos-ruleta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoProducto)
      })

      if (respuesta.ok) {
        toast({
          title: "✅ Éxito",
          description: "Producto agregado a la ruleta"
        })
        setNuevoProducto({
          nombre: '',
          tipo: 'PRODUCTO',
          descripcion: '',
          precio: 0,
          probabilidad: 1.0
        })
        await cargarDatos()
      } else {
        const error = await respuesta.json()
        setError(error.message || 'Error al agregar producto')
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Error de conexión')
    } finally {
      setIsLoading(false)
    }
  }

  const eliminarProducto = async (id: string) => {
    if (!confirm('¿Está seguro de eliminar este producto de la ruleta?')) return

    setIsLoading(true)
    try {
      const respuesta = await fetch(`/api/admin/productos-ruleta/${id}`, {
        method: 'DELETE'
      })

      if (respuesta.ok) {
        toast({
          title: "✅ Producto eliminado",
          description: "El producto ha sido removido de la ruleta"
        })
        await cargarDatos()
      } else {
        toast({
          title: "❌ Error",
          description: "No se pudo eliminar el producto",
          variant: "destructive"
        })
      }
    } catch (error) {
      console.error('Error:', error)
      setError('Error al eliminar producto')
    } finally {
      setIsLoading(false)
    }
  }

  const editarProducto = (producto: ProductoRuleta) => {
    setProductoEditando({ ...producto })
    setDialogEditOpen(true)
  }

  const guardarEdicionProducto = async () => {
    if (!productoEditando || !productoEditando.nombre.trim()) return

    setIsLoading(true)
    try {
      const respuesta = await fetch(`/api/admin/productos-ruleta/${productoEditando.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: productoEditando.nombre,
          tipo: productoEditando.tipo,
          descripcion: productoEditando.descripcion,
          precio: productoEditando.precio || 0,
          probabilidad: productoEditando.probabilidad
        })
      })

      if (respuesta.ok) {
        toast({
          title: "✅ Producto actualizado",
          description: "Los cambios han sido guardados"
        })
        setDialogEditOpen(false)
        setProductoEditando(null)
        await cargarDatos()
      } else {
        toast({
          title: "❌ Error",
          description: "No se pudo actualizar el producto",
          variant: "destructive"
        })
      }
    } catch (error) {
      console.error('Error:', error)
      toast({
        title: "❌ Error",
        description: "Error de conexión",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const descargarManualPDF = async () => {
    try {
      const response = await fetch('/api/admin/manual-pdf')
      if (response.ok) {
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'Manual_Administrador_AVICARNES_v4.pdf'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        
        toast({
          title: "✅ Manual descargado",
          description: "El manual PDF ha sido descargado exitosamente"
        })
      }
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "No se pudo descargar el manual",
        variant: "destructive"
      })
    }
  }

  const exportarClientes = async (formato: 'pdf' | 'excel') => {
    try {
      const response = await fetch(`/api/admin/exportar-clientes?formato=${formato}`)
      if (response.ok) {
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `Clientes_AVICARNES_${new Date().toISOString().split('T')[0]}.${formato === 'excel' ? 'xlsx' : 'pdf'}`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        
        toast({
          title: "✅ Datos exportados",
          description: `Los datos de clientes han sido exportados en formato ${formato.toUpperCase()}`
        })
      }
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "No se pudo exportar los datos",
        variant: "destructive"
      })
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-yellow-50 to-red-100">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="w-full max-w-md shadow-2xl border-0">
            <CardHeader className="text-center bg-gradient-to-r from-red-600 to-yellow-500 text-white rounded-t-lg">
              <Settings className="w-16 h-16 mx-auto mb-4 text-white" />
              <CardTitle className="text-2xl font-bold">Panel de Administración</CardTitle>
              <CardDescription className="text-red-100 text-lg">AVICARNES - Sorteo Navideño</CardDescription>
            <div className="mt-4 text-center">
              <Link href="/admin/change-password" className="text-blue-600 hover:underline">
                Cambiar contraseña
              </Link>
            </div>
    
            </CardHeader>
            <CardContent className="space-y-6 p-8">
              <div>
                <Label htmlFor="password" className="text-gray-700 font-semibold mb-2 block">
                  🔐 Clave de Administrador
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingrese AVIC2024"
                    className="pr-12 h-12 text-lg border-2 border-gray-300 focus:border-red-500"
                    onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  />
                  
                </div>
              </div>

              {error && (
                <Alert variant="destructive" className="border-red-300">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="font-medium">{error}</AlertDescription>
                </Alert>
              )}

              <Button 
                onClick={handleLogin} 
                className="w-full bg-gradient-to-r from-red-600 to-yellow-500 hover:from-red-700 hover:to-yellow-600 h-12 text-lg font-semibold"
                disabled={isLoading}
              >
                <Key className="w-5 h-5 mr-2" />
                {isLoading ? 'Verificando...' : 'Acceder al Panel'}
              </Button>

              <div className="text-center text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
                <Shield className="w-4 h-4 inline mr-1" />
                Acceso restringido solo para administradores autorizados
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-lg border-0">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-yellow-500 bg-clip-text text-transparent">
                  Panel de Administración
                </h1>
                <p className="text-gray-600 text-lg">AVICARNES - Gestión del Sorteo Navideño</p>
              </div>
              <div className="flex space-x-3">
                <Link href="/admin/change-password">
                  <Button
                    variant="outline"
                    className="border-purple-500 text-purple-600 hover:bg-purple-50"
                  >
                    <Key className="w-4 h-4 mr-2" />
                    Cambiar Clave
                  </Button>
                </Link>
                <Button
                  onClick={descargarManualPDF}
                  variant="outline"
                  className="border-blue-500 text-blue-600 hover:bg-blue-50"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Manual PDF
                </Button>
                <Badge variant="outline" className="text-green-600 border-green-600 px-4 py-2">
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  Acceso Autorizado
                </Badge>
              </div>
            </div>
          </div>

          <Tabs defaultValue="codigos" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 bg-white shadow-lg rounded-xl p-2 border-0">
              <TabsTrigger 
                value="codigos" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white font-semibold"
              >
                🔑 Códigos Diarios
              </TabsTrigger>
              <TabsTrigger 
                value="ruleta"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-green-600 data-[state=active]:text-white font-semibold"
              >
                🎁 Productos Ruleta
              </TabsTrigger>
              <TabsTrigger 
                value="configuracion"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white font-semibold"
              >
                ⚙️ Configuración
              </TabsTrigger>
              <TabsTrigger 
                value="compras"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white font-semibold"
              >
                📊 Base de Datos
              </TabsTrigger>
            </TabsList>

            {/* TAB CÓDIGOS DIARIOS */}
            <TabsContent value="codigos" className="space-y-6">
              <Card className="shadow-xl border-0 bg-gradient-to-br from-white to-blue-50">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
                  <CardTitle className="flex items-center text-2xl">
                    <Key className="w-6 h-6 mr-3" />
                    Generar Código Diario
                  </CardTitle>
                  <CardDescription className="text-blue-100 text-lg">
                    Genere un código único para que los clientes participen en la ruleta
                  </CardDescription>
            <div className="mt-4 text-center">
              <Link href="/admin/change-password" className="text-blue-600 hover:underline">
                Cambiar contraseña
              </Link>
            </div>
    
                </CardHeader>
                <CardContent className="space-y-6 p-8">
                  <Alert className="border-green-200 bg-green-50">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <AlertDescription className="text-green-800 font-medium">
                      <strong>✅ NUEVA FUNCIONALIDAD:</strong> Ahora puede generar códigos en cualquier momento del día. 
                      El código se activará inmediatamente para que los clientes puedan participar.
                    </AlertDescription>
                  </Alert>
                  
                  <div className="flex space-x-4">
                    <Input
                      placeholder="Ej: AVIC040825, AVICARNES04AGO, etc."
                      value={nuevoCodigo}
                      onChange={(e) => setNuevoCodigo(e.target.value.toUpperCase())}
                      className="flex-1 h-12 text-lg border-2 border-gray-300 focus:border-blue-500"
                    />
                    <Button 
                      onClick={generarCodigoDiario}
                      disabled={isLoading}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-8 h-12"
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      Generar Código
                    </Button>
                  </div>

                  {error && (
                    <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>

              <Card className="shadow-xl border-0">
                <CardHeader>
                  <CardTitle className="text-xl">📋 Códigos Activos Recientes</CardTitle>
                  <CardDescription>Últimos códigos generados para el sorteo</CardDescription>
            <div className="mt-4 text-center">
              <Link href="/admin/change-password" className="text-blue-600 hover:underline">
                Cambiar contraseña
              </Link>
            </div>
    
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {codigosDiarios.length > 0 ? (
                      codigosDiarios.slice(0, 10).map((codigo) => (
                        <div 
                          key={codigo.id}
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="bg-blue-100 p-2 rounded-lg">
                              <Key className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <span className="font-mono font-bold text-lg text-gray-900">{codigo.codigo}</span>
                              <div className="text-sm text-gray-500">
                                Generado: {new Date(codigo.fecha).toLocaleDateString('es-ES', {
                                  weekday: 'long',
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </div>
                            </div>
                          </div>
                          <Badge 
                            variant={codigo.activo ? "default" : "secondary"}
                            className={codigo.activo ? "bg-green-500 text-white" : ""}
                          >
                            {codigo.activo ? "✅ Activo" : "❌ Inactivo"}
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12">
                        <Key className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg">No hay códigos generados aún</p>
                        <p className="text-gray-400">Genere el primer código para comenzar</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB PRODUCTOS RULETA */}
            <TabsContent value="ruleta" className="space-y-6">
              <Card className="shadow-xl border-0 bg-gradient-to-br from-white to-green-50">
                <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
                  <CardTitle className="flex items-center text-2xl">
                    <Gift className="w-6 h-6 mr-3" />
                    Agregar Producto a la Ruleta
                  </CardTitle>
                  <CardDescription className="text-green-100 text-lg">
                    Configure los productos, descuentos y cupones disponibles en la ruleta
                  </CardDescription>
            <div className="mt-4 text-center">
              <Link href="/admin/change-password" className="text-blue-600 hover:underline">
                Cambiar contraseña
              </Link>
            </div>
    
                </CardHeader>
                <CardContent className="space-y-6 p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label className="text-gray-700 font-semibold">Nombre del producto</Label>
                      <Input
                        value={nuevoProducto.nombre}
                        onChange={(e) => setNuevoProducto(prev => ({ ...prev, nombre: e.target.value }))}
                        placeholder="Ej: Pierna de pollo"
                        className="h-12 text-lg border-2 border-gray-300 focus:border-green-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-700 font-semibold">Tipo</Label>
                      <Select 
                        value={nuevoProducto.tipo} 
                        onValueChange={(value) => setNuevoProducto(prev => ({ ...prev, tipo: value as 'PRODUCTO' | 'DESCUENTO' | 'CUPON' }))}
                      >
                        <SelectTrigger className="h-12 text-lg border-2 border-gray-300 focus:border-green-500">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PRODUCTO">Producto</SelectItem>
                          <SelectItem value="DESCUENTO">Descuento</SelectItem>
                          <SelectItem value="CUPON">Cupón</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-700 font-semibold flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        Precio (Control interno)
                      </Label>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        value={nuevoProducto.precio}
                        onChange={(e) => setNuevoProducto(prev => ({ ...prev, precio: parseFloat(e.target.value) || 0 }))}
                        placeholder="0.00"
                        className="h-12 text-lg border-2 border-gray-300 focus:border-green-500"
                      />
                      <p className="text-xs text-gray-500">Solo para control interno, no se muestra en la ruleta</p>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-700 font-semibold">Descripción</Label>
                      <Input
                        value={nuevoProducto.descripcion}
                        onChange={(e) => setNuevoProducto(prev => ({ ...prev, descripcion: e.target.value }))}
                        placeholder="Descripción opcional"
                        className="h-12 text-lg border-2 border-gray-300 focus:border-green-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-700 font-semibold">Probabilidad</Label>
                      <Input
                        type="number"
                        step="0.1"
                        min="0.1"
                        max="10"
                        value={nuevoProducto.probabilidad}
                        onChange={(e) => setNuevoProducto(prev => ({ ...prev, probabilidad: parseFloat(e.target.value) }))}
                        placeholder="1.0"
                        className="h-12 text-lg border-2 border-gray-300 focus:border-green-500"
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={agregarProductoRuleta}
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 h-12 text-lg font-semibold"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    {isLoading ? 'Creando...' : 'Crear Producto'}
                  </Button>
                </CardContent>
              </Card>

              {/* Lista de productos */}
              <Card className="shadow-xl border-0">
                <CardHeader>
                  <CardTitle>Productos Configurados</CardTitle>
                  <CardDescription>
                    Lista de todos los productos disponibles en la ruleta
                  </CardDescription>
            <div className="mt-4 text-center">
              <Link href="/admin/change-password" className="text-blue-600 hover:underline">
                Cambiar contraseña
              </Link>
            </div>
    
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {productosRuleta.map((producto) => (
                      <div
                        key={producto.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">
                            {producto.nombre}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {producto.descripcion || 'Sin descripción'}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs">
                            <span className={`px-2 py-1 rounded-full ${
                              producto.tipo === 'PRODUCTO' ? 'bg-blue-100 text-blue-800' :
                              producto.tipo === 'DESCUENTO' ? 'bg-green-100 text-green-800' :
                              'bg-purple-100 text-purple-800'
                            }`}>
                              {producto.tipo}
                            </span>
                            {producto.precio && producto.precio > 0 && (
                              <span className="text-green-600 font-semibold bg-green-50 px-2 py-1 rounded">
                                💰 ${producto.precio.toFixed(2)}
                              </span>
                            )}
                            <span className="text-gray-500">
                              Probabilidad: {producto.probabilidad}
                            </span>
                            <span className={`${producto.activo ? 'text-green-600' : 'text-red-600'}`}>
                              {producto.activo ? 'Activo' : 'Inactivo'}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => editarProducto(producto)}
                          >
                            <Edit3 className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="text-red-600 border-red-200 hover:bg-red-50"
                            onClick={() => eliminarProducto(producto.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* TAB CONFIGURACIÓN */}
            <TabsContent value="configuracion" className="space-y-6">
              <AdminConfiguracionMejorada />
            </TabsContent>

            {/* TAB BASE DE DATOS */}
            <TabsContent value="compras" className="space-y-6">
              <Card className="shadow-xl border-0">
                <CardHeader className="bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-t-lg">
                  <CardTitle className="flex items-center text-2xl">
                    <FileText className="w-6 h-6 mr-3" />
                    Base de Datos y Exportación
                  </CardTitle>
                  <CardDescription className="text-orange-100 text-lg">
                    Gestión de clientes, compras y exportación de datos
                  </CardDescription>
            <div className="mt-4 text-center">
              <Link href="/admin/change-password" className="text-blue-600 hover:underline">
                Cambiar contraseña
              </Link>
            </div>
    
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  {/* Estadísticas generales */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-3 mb-2">
                        <Users className="w-8 h-8 text-blue-600" />
                        <h3 className="text-xl font-bold text-blue-800">Clientes</h3>
                      </div>
                      <p className="text-3xl font-bold text-blue-600">{clientes.length}</p>
                      <p className="text-blue-600 text-sm">registrados en total</p>
                    </div>

                    <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                      <div className="flex items-center gap-3 mb-2">
                        <ShoppingCart className="w-8 h-8 text-green-600" />
                        <h3 className="text-xl font-bold text-green-800">Compras</h3>
                      </div>
                      <p className="text-3xl font-bold text-green-600">{compras.length}</p>
                      <p className="text-green-600 text-sm">compras registradas</p>
                    </div>

                    <div className="bg-purple-50 p-6 rounded-xl border border-purple-200">
                      <div className="flex items-center gap-3 mb-2">
                        <DollarSign className="w-8 h-8 text-purple-600" />
                        <h3 className="text-xl font-bold text-purple-800">Total Vendido</h3>
                      </div>
                      <p className="text-3xl font-bold text-purple-600">
                        ${compras.reduce((sum, compra) => sum + compra.valor, 0).toFixed(2)}
                      </p>
                      <p className="text-purple-600 text-sm">en compras verificadas</p>
                    </div>
                  </div>

                  {/* Botones de exportación */}
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Exportar Datos</h3>
                    <div className="flex flex-wrap gap-4">
                      <Button
                        onClick={() => exportarClientes('pdf')}
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Exportar Clientes (PDF)
                      </Button>
                      <Button
                        onClick={() => exportarClientes('excel')}
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Exportar Clientes (Excel)
                      </Button>
                    </div>
                  </div>

                  {/* Resumen de clientes top */}
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl border border-yellow-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">🏆 Top 5 Clientes (Ranking Gran Premio)</h3>
                    <div className="space-y-3">
                      {clientes
                        .sort((a, b) => b.compras - a.compras)
                        .slice(0, 5)
                        .map((cliente, index) => (
                          <div key={cliente.id} className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                                index === 0 ? 'bg-yellow-500' :
                                index === 1 ? 'bg-gray-400' :
                                index === 2 ? 'bg-orange-600' : 'bg-blue-500'
                              }`}>
                                {index + 1}
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800">{cliente.nombre}</p>
                                <p className="text-sm text-gray-600">{cliente.cedula}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg text-green-600">{cliente.compras}</p>
                              <p className="text-xs text-gray-500">compras</p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      {/* Dialog para editar productos */}
      <Dialog open={dialogEditOpen} onOpenChange={setDialogEditOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Producto</DialogTitle>
            <DialogDescription>
              Modifique los detalles del producto de la ruleta
            </DialogDescription>
          </DialogHeader>
          {productoEditando && (
            <div className="space-y-4">
              <div>
                <Label>Nombre</Label>
                <Input
                  value={productoEditando.nombre}
                  onChange={(e) => setProductoEditando({
                    ...productoEditando,
                    nombre: e.target.value
                  })}
                />
              </div>
              <div>
                <Label>Tipo</Label>
                <Select 
                  value={productoEditando.tipo}
                  onValueChange={(value: any) => setProductoEditando({
                    ...productoEditando,
                    tipo: value
                  })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PRODUCTO">Producto</SelectItem>
                    <SelectItem value="DESCUENTO">Descuento</SelectItem>
                    <SelectItem value="CUPON">Cupón</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Precio (Control interno)</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  value={productoEditando.precio || 0}
                  onChange={(e) => setProductoEditando({
                    ...productoEditando,
                    precio: parseFloat(e.target.value) || 0
                  })}
                />
              </div>
              <div>
                <Label>Descripción</Label>
                <Input
                  value={productoEditando.descripcion || ''}
                  onChange={(e) => setProductoEditando({
                    ...productoEditando,
                    descripcion: e.target.value
                  })}
                />
              </div>
              <div>
                <Label>Probabilidad</Label>
                <Input
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="10"
                  value={productoEditando.probabilidad}
                  onChange={(e) => setProductoEditando({
                    ...productoEditando,
                    probabilidad: parseFloat(e.target.value)
                  })}
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button
                  onClick={guardarEdicionProducto}
                  disabled={isLoading}
                  className="flex-1"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Guardar
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setDialogEditOpen(false)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

