
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('📧 Actualizando emails de clientes de prueba...')
  
  const clientUpdates = [
    { cedula: '1234567890', email: 'maria.gonzalez@email.com' },
    { cedula: '0987654321', email: 'carlos.rodriguez@email.com' },
    { cedula: '1122334455', email: 'ana.lopez@email.com' }
  ]
  
  for (const update of clientUpdates) {
    await prisma.cliente.update({
      where: { cedula: update.cedula },
      data: { email: update.email }
    })
    console.log(`✅ Email actualizado para cédula ${update.cedula}: ${update.email}`)
  }
  
  console.log('\n🎯 Clientes de prueba actualizados:')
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
