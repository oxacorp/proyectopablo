
'use client'

import { useState, useEffect } from 'react'
import { signOut, useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { 
  Settings, 
  LogOut, 
  Users, 
  ShoppingCart, 
  Gift, 
  Plus,
  Trash2,
  Edit,
  Eye,
  BarChart3
} from 'lucide-react'
import { motion } from 'framer-motion'

interface ProductoRuleta {
  id: string
  nombre: string
  tipo: string
  descripcion?: string
  probabilidad: number
  activo: boolean
}

interface EstadisticasAdmin {
  totalClientes: number
  totalCompras: number
  valorTotalCompras: number
  participacionesRecientes: number
}

export function AdminDashboard() {
  const { data: session } = useSession()
  const [activeTab, setActiveTab] = useState('estadisticas')
  const [productos, setProductos] = useState<ProductoRuleta[]>([])
  const [estadisticas, setEstadisticas] = useState<EstadisticasAdmin | null>(null)
  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: '',
    tipo: 'PRODUCTO',
    descripcion: '',
    probabilidad: 1.0
  })
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    cargarDatos()
  }, [])

  const cargarDatos = async () => {
    try {
      // Cargar productos de la ruleta
      const productosRes = await fetch('/api/productos-ruleta')
      if (productosRes.ok) {
        const data = await productosRes.json()
        setProductos(data?.productos || [])
      }

      // Cargar estadísticas
      const estadisticasRes = await fetch('/api/admin/estadisticas')
      if (estadisticasRes.ok) {
        const data = await estadisticasRes.json()
        setEstadisticas(data?.estadisticas)
      }
    } catch (error) {
      console.error('Error loading admin data:', error)
    }
  }

  const crearProducto = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/productos-ruleta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoProducto)
      })

      if (response.ok) {
        toast({
          title: "Producto creado",
          description: "El producto ha sido agregado a la ruleta.",
        })
        setNuevoProducto({
          nombre: '',
          tipo: 'PRODUCTO',
          descripcion: '',
          probabilidad: 1.0
        })
        cargarDatos()
      } else {
        const error = await response.json()
        toast({
          title: "Error",
          description: error?.message || "No se pudo crear el producto.",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Error de conexión.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const tabs = [
    { id: 'estadisticas', label: 'Estadísticas', icon: BarChart3 },
    { id: 'productos', label: 'Productos Ruleta', icon: Gift },
    { id: 'clientes', label: 'Clientes', icon: Users },
    { id: 'compras', label: 'Compras', icon: ShoppingCart }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Settings className="w-8 h-8 text-red-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Panel de Administración</h1>
                <p className="text-sm text-gray-600">AVICARNES Sorteo Navideño</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Bienvenido, {session?.user?.name || session?.user?.email}
              </span>
              <Button
                onClick={() => signOut({ callbackUrl: '/' })}
                variant="outline"
                size="sm"
                className="text-red-600 border-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm mb-6">
          {tabs?.map((tab) => {
            const Icon = tab?.icon
            return (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab?.id
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-gray-700 hover:text-red-600 hover:bg-red-50'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {tab?.label}
              </button>
            )
          })}
        </div>

        {/* Contenido de las tabs */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'estadisticas' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Total Clientes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">
                    {estadisticas?.totalClientes || 0}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Clientes registrados
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Total Compras
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">
                    {estadisticas?.totalCompras || 0}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Compras verificadas
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Valor Total
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">
                    ${estadisticas?.valorTotalCompras?.toFixed(2) || '0.00'}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    En compras registradas
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">
                    Participaciones
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">
                    {estadisticas?.participacionesRecientes || 0}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Últimas 24 horas
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'productos' && (
            <div className="space-y-6">
              {/* Formulario para nuevo producto */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Agregar Producto a la Ruleta
                  </CardTitle>
                  <CardDescription>
                    Configura los productos, descuentos y cupones disponibles
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={crearProducto} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">Nombre del producto</Label>
                      <Input
                        id="nombre"
                        value={nuevoProducto?.nombre}
                        onChange={(e) => setNuevoProducto(prev => ({ ...prev, nombre: e.target.value }))}
                        placeholder="Ej: Pierna de pollo"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tipo">Tipo</Label>
                      <Select 
                        value={nuevoProducto?.tipo} 
                        onValueChange={(value) => setNuevoProducto(prev => ({ ...prev, tipo: value }))}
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

                    <div className="space-y-2">
                      <Label htmlFor="descripcion">Descripción</Label>
                      <Input
                        id="descripcion"
                        value={nuevoProducto?.descripcion}
                        onChange={(e) => setNuevoProducto(prev => ({ ...prev, descripcion: e.target.value }))}
                        placeholder="Descripción opcional"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="probabilidad">Probabilidad</Label>
                      <Input
                        id="probabilidad"
                        type="number"
                        step="0.1"
                        min="0.1"
                        max="10"
                        value={nuevoProducto?.probabilidad}
                        onChange={(e) => setNuevoProducto(prev => ({ ...prev, probabilidad: parseFloat(e.target.value) }))}
                        placeholder="1.0"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Button 
                        type="submit" 
                        disabled={isLoading}
                        className="avicarnes-gradient text-white hover:opacity-90"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        {isLoading ? 'Creando...' : 'Crear Producto'}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Lista de productos */}
              <Card>
                <CardHeader>
                  <CardTitle>Productos Configurados</CardTitle>
                  <CardDescription>
                    Lista de todos los productos disponibles en la ruleta
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {productos?.map((producto) => (
                      <div
                        key={producto?.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">
                            {producto?.nombre}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {producto?.descripcion || 'Sin descripción'}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs">
                            <span className={`px-2 py-1 rounded-full ${
                              producto?.tipo === 'PRODUCTO' ? 'bg-blue-100 text-blue-800' :
                              producto?.tipo === 'DESCUENTO' ? 'bg-green-100 text-green-800' :
                              'bg-purple-100 text-purple-800'
                            }`}>
                              {producto?.tipo}
                            </span>
                            <span className="text-gray-500">
                              Probabilidad: {producto?.probabilidad}
                            </span>
                            <span className={`${producto?.activo ? 'text-green-600' : 'text-red-600'}`}>
                              {producto?.activo ? 'Activo' : 'Inactivo'}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'clientes' && (
            <Card>
              <CardHeader>
                <CardTitle>Gestión de Clientes</CardTitle>
                <CardDescription>
                  Administrar clientes registrados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Funcionalidad en desarrollo...</p>
              </CardContent>
            </Card>
          )}

          {activeTab === 'compras' && (
            <Card>
              <CardHeader>
                <CardTitle>Gestión de Compras</CardTitle>
                <CardDescription>
                  Verificar y administrar compras registradas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Funcionalidad en desarrollo...</p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  )
}
