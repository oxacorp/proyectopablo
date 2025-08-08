
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { QRCodeGenerator } from '@/components/qr-code-generator'

export default function QRCodePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              📱 Código QR
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Escanea nuestro código QR desde cualquiera de nuestras sucursales para acceder rápidamente al sorteo
            </p>
          </div>
          <QRCodeGenerator />
        </div>
      </div>
      <Footer />
    </main>
  )
}
