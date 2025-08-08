
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🔧 Generando código de prueba...')
  
  // Crear código de prueba para hoy
  const codigoPrueba = 'AVICARNES2024'
  
  const codigoDiario = await prisma.codigoCompraDiario.upsert({
    where: { codigo: codigoPrueba },
    update: {
      activo: true,
      fecha: new Date()
    },
    create: {
      codigo: codigoPrueba,
      activo: true,
      fecha: new Date(),
      creadoPor: 'admin'
    }
  })
  
  console.log(`✅ Código de prueba creado: ${codigoDiario.codigo}`)
  console.log(`📅 Fecha: ${codigoDiario.fecha.toLocaleDateString()}`)
  console.log(`🔴 Estado: ${codigoDiario.activo ? 'Activo' : 'Inactivo'}`)
  
  console.log('\n🎯 Para probar la aplicación:')
  console.log(`1. Usa la cédula: 1234567890 (Cliente: Juan Pérez)`)
  console.log(`2. Usa el código del día: ${codigoPrueba}`)
  console.log(`3. Clave de administrador: AVIC2024`)
  
  console.log('\n📧 Credenciales de otros clientes de prueba:')
  const clientes = await prisma.cliente.findMany()
  clientes.forEach(cliente => {
    console.log(`   • ${cliente.nombre} - Cédula: ${cliente.cedula} - Email: ${cliente.email}`)
  })
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
