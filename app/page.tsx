
import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { FeaturesSection } from '@/components/features-section'
import { StatsSection } from '@/components/stats-section'
import { GranPremioInfo } from '@/components/gran-premio-info'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Gift, User, ShoppingCart, Trophy, Sparkles, ArrowRight } from 'lucide-react'

export default async function Home() {
  // Cargar configuración pública
  let configuracion = null
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/configuracion-publica`, {
      cache: 'no-store' // Asegurar que siempre obtenga datos frescos
    })
    if (response.ok) {
      configuracion = await response.json()
    }
  } catch (error) {
    console.error('Error loading public configuration:', error)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-red-100">
      <Navbar />
      
      <main>
        <HeroSection />
        
        {/* Sección de acceso rápido mejorada */}
        <section className="py-16 bg-white/80 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-yellow-500 bg-clip-text text-transparent mb-4">
                ¡Comienza tu aventura {configuracion?.nombreMarca || 'AVICARNES'}!
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Regístrate, participa en nuestra increíble ruleta mejorada y compite por el {configuracion?.nombreSorteo?.toLowerCase() || 'gran premio navideño'}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <div>
                <Card className="h-full border-0 shadow-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <CardHeader className="text-center pb-4">
                    <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-blue-800">Registro de Cliente</CardTitle>
                    <CardDescription className="text-blue-600">
                      Únete a la familia {configuracion?.nombreMarca || 'AVICARNES'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pt-0">
                    <p className="text-sm text-blue-700 mb-6">
                      Regístrate con tus datos básicos y participa automáticamente por el {configuracion?.nombreSorteo?.toLowerCase() || 'gran premio navideño'}
                    </p>
                    <Link href="/registro-cliente">
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                        Registrarme Ahora
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="h-full border-0 shadow-xl bg-gradient-to-br from-green-50 to-green-100 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <CardHeader className="text-center pb-4">
                    <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShoppingCart className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-green-800">Registro de Compras</CardTitle>
                    <CardDescription className="text-green-600">
                      Registra tus compras fácilmente
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pt-0">
                    <p className="text-sm text-green-700 mb-6">
                      Cada compra cuenta para el gran premio. Registra compras desde $15 en cualquier sucursal
                    </p>
                    <Link href="/registro-compra">
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold">
                        Registrar Compra
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="h-full border-0 shadow-xl bg-gradient-to-br from-red-50 to-yellow-100 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <CardHeader className="text-center pb-4">
                    <div className="bg-gradient-to-r from-red-500 to-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Gift className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-transparent bg-gradient-to-r from-red-600 to-yellow-600 bg-clip-text">
                      Ruleta Mejorada
                    </CardTitle>
                    <CardDescription className="text-red-600">
                      ¡Nueva experiencia visual!
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pt-0">
                    <p className="text-sm text-red-700 mb-6">
                      Participa en nuestra increíble ruleta rediseñada con el código del día y gana premios instantáneos
                    </p>
                    <Link href="/sorteo">
                      <Button className="w-full bg-gradient-to-r from-red-600 to-yellow-500 hover:from-red-700 hover:to-yellow-600 text-white font-semibold">
                        🎡 Girar Ruleta
                        <Sparkles className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="h-full border-0 shadow-xl bg-gradient-to-br from-purple-50 to-pink-100 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <CardHeader className="text-center pb-4">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Trophy className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
                      Gran Premio
                    </CardTitle>
                    <CardDescription className="text-purple-600">
                      Cena navideña completa
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pt-0">
                    <p className="text-sm text-purple-700 mb-6">
                      El cliente con más compras del año ganará una cena navideña valorada en más de $200
                    </p>
                    <Link href="/gran-premio">
                      <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold">
                        Ver Gran Premio
                        <Trophy className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <FeaturesSection />
        <StatsSection />
        <GranPremioInfo />
      </main>
      
      <Footer />
    </div>
  )
}

