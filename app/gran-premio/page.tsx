
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { GranPremioInfo } from '@/components/gran-premio-info'

export default function GranPremioPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              👑 Gran Premio Navideño
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              El cliente con más compras registradas durante el año se llevará 
              nuestra espectacular cena navideña completa para 5 personas
            </p>
          </div>
          <GranPremioInfo />
        </div>
      </div>
      <Footer />
    </main>
  )
}
