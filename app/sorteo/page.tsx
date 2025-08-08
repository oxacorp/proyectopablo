
import { Navbar } from '@/components/navbar'
import { RuletaSorteoMejorada } from '@/components/ruleta-sorteo-mejorada'
import { Footer } from '@/components/footer'

export default function SorteoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-red-100">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <RuletaSorteoMejorada />
        </div>
      </main>
      <Footer />
    </div>
  )
}
