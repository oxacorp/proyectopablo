
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { RegistroClienteForm } from '@/components/registro-cliente-form'

export default function RegistroClientePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Registro de Cliente
            </h1>
            <p className="text-lg text-gray-600">
              Completa tus datos para participar en nuestro sorteo navideño
            </p>
          </div>
          <RegistroClienteForm />
        </div>
      </div>
      <Footer />
    </main>
  )
}
