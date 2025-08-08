
import { PrismaClient, TipoProducto, CanalCompra } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...')

  try {
    // Crear sucursales
    console.log('📍 Creando sucursales...')
    const sucursales = await Promise.all([
      prisma.sucursal.upsert({
        where: { id: 'sucursal-principal' },
        update: {},
        create: {
          id: 'sucursal-principal',
          nombre: 'Principal',
          direccion: 'Tejar y Sarar',
          activa: true
        }
      }),
      prisma.sucursal.upsert({
        where: { id: 'sucursal-1' },
        update: {},
        create: {
          id: 'sucursal-1',
          nombre: 'Sucursal 1',
          direccion: 'Antonio Vega Muños y Vargas Machuca',
          activa: true
        }
      }),
      prisma.sucursal.upsert({
        where: { id: 'sucursal-2' },
        update: {},
        create: {
          id: 'sucursal-2',
          nombre: 'Sucursal 2',
          direccion: 'Pio Bravo y Vargas Machuca',
          activa: true
        }
      }),
      prisma.sucursal.upsert({
        where: { id: 'sucursal-3' },
        update: {},
        create: {
          id: 'sucursal-3',
          nombre: 'Sucursal 3',
          direccion: 'Camino a Racar 150 metros arriba de la Iglesia San Pedro del Cebollar',
          activa: true
        }
      })
    ])
    console.log(`✅ ${sucursales.length} sucursales creadas`)

    // Crear productos para la ruleta
    console.log('🎁 Creando productos de la ruleta...')
    const productos = await Promise.all([
      prisma.productoRuleta.upsert({
        where: { id: 'producto-pierna-pollo' },
        update: {},
        create: {
          id: 'producto-pierna-pollo',
          nombre: 'Pierna de Pollo',
          tipo: TipoProducto.PRODUCTO,
          descripcion: 'Pierna de pollo fresca de la mejor calidad',
          probabilidad: 2.0,
          activo: true
        }
      }),
      prisma.productoRuleta.upsert({
        where: { id: 'producto-funda-leche' },
        update: {},
        create: {
          id: 'producto-funda-leche',
          nombre: 'Funda de Leche',
          tipo: TipoProducto.PRODUCTO,
          descripcion: 'Funda de leche fresca de 1 litro',
          probabilidad: 2.5,
          activo: true
        }
      }),
      prisma.productoRuleta.upsert({
        where: { id: 'producto-vieneza-pollo' },
        update: {},
        create: {
          id: 'producto-vieneza-pollo',
          nombre: 'Paquete de Vieneza de Pollo',
          tipo: TipoProducto.PRODUCTO,
          descripcion: 'Deliciosas vienezas de pollo de 500g',
          probabilidad: 2.0,
          activo: true
        }
      }),
      prisma.productoRuleta.upsert({
        where: { id: 'descuento-10' },
        update: {},
        create: {
          id: 'descuento-10',
          nombre: '10% de Descuento',
          tipo: TipoProducto.DESCUENTO,
          descripcion: '10% de descuento en tu próxima compra mayor a $20',
          probabilidad: 1.5,
          activo: true
        }
      }),
      prisma.productoRuleta.upsert({
        where: { id: 'descuento-15' },
        update: {},
        create: {
          id: 'descuento-15',
          nombre: '15% de Descuento',
          tipo: TipoProducto.DESCUENTO,
          descripcion: '15% de descuento en tu próxima compra mayor a $30',
          probabilidad: 1.0,
          activo: true
        }
      }),
      prisma.productoRuleta.upsert({
        where: { id: 'cupon-especial' },
        update: {},
        create: {
          id: 'cupon-especial',
          nombre: 'Cupón Especial',
          tipo: TipoProducto.CUPON,
          descripcion: 'Cupón especial para productos selectos',
          probabilidad: 1.0,
          activo: true
        }
      })
    ])
    console.log(`✅ ${productos.length} productos de ruleta creados`)

    // Crear usuario administrador
    console.log('👤 Creando usuario administrador...')
    const hashedPassword = await bcrypt.hash('johndoe123', 12)
    
    const adminUser = await prisma.user.upsert({
      where: { email: 'john@doe.com' },
      update: {},
      create: {
        email: 'john@doe.com',
        name: 'Admin AVICARNES',
        emailVerified: new Date()
      }
    })
    console.log(`✅ Usuario administrador creado: ${adminUser.email}`)

    // Crear algunos clientes de ejemplo
    console.log('👥 Creando clientes de ejemplo...')
    const clientesEjemplo = await Promise.all([
      prisma.cliente.upsert({
        where: { cedula: '1234567890' },
        update: {},
        create: {
          nombre: 'María González',
          telefono: '0987654321',
          cedula: '1234567890'
        }
      }),
      prisma.cliente.upsert({
        where: { cedula: '0987654321' },
        update: {},
        create: {
          nombre: 'Carlos Rodríguez',
          telefono: '0912345678',
          cedula: '0987654321'
        }
      }),
      prisma.cliente.upsert({
        where: { cedula: '1122334455' },
        update: {},
        create: {
          nombre: 'Ana López',
          telefono: '0998877665',
          cedula: '1122334455'
        }
      })
    ])
    console.log(`✅ ${clientesEjemplo.length} clientes de ejemplo creados`)

    // Crear algunas compras de ejemplo para generar ranking inicial
    console.log('🛒 Creando compras de ejemplo...')
    const comprasEjemplo = await Promise.all([
      // María González - 5 compras
      prisma.compra.upsert({
        where: { codigo: 'COMP001' },
        update: {},
        create: {
          codigo: 'COMP001',
          valor: 25.50,
          canal: CanalCompra.SUCURSAL,
          clienteId: clientesEjemplo[0].id,
          sucursalId: sucursales[0].id,
          verificada: true
        }
      }),
      prisma.compra.upsert({
        where: { codigo: 'COMP002' },
        update: {},
        create: {
          codigo: 'COMP002',
          valor: 32.00,
          canal: CanalCompra.WHATSAPP,
          clienteId: clientesEjemplo[0].id,
          verificada: true
        }
      }),
      prisma.compra.upsert({
        where: { codigo: 'COMP003' },
        update: {},
        create: {
          codigo: 'COMP003',
          valor: 18.75,
          canal: CanalCompra.SUCURSAL,
          clienteId: clientesEjemplo[0].id,
          sucursalId: sucursales[1].id,
          verificada: true
        }
      }),
      prisma.compra.upsert({
        where: { codigo: 'COMP004' },
        update: {},
        create: {
          codigo: 'COMP004',
          valor: 45.20,
          canal: CanalCompra.SUCURSAL,
          clienteId: clientesEjemplo[0].id,
          sucursalId: sucursales[0].id,
          verificada: true
        }
      }),
      prisma.compra.upsert({
        where: { codigo: 'COMP005' },
        update: {},
        create: {
          codigo: 'COMP005',
          valor: 29.90,
          canal: CanalCompra.WHATSAPP,
          clienteId: clientesEjemplo[0].id,
          verificada: true
        }
      }),

      // Carlos Rodríguez - 3 compras
      prisma.compra.upsert({
        where: { codigo: 'COMP006' },
        update: {},
        create: {
          codigo: 'COMP006',
          valor: 38.50,
          canal: CanalCompra.SUCURSAL,
          clienteId: clientesEjemplo[1].id,
          sucursalId: sucursales[2].id,
          verificada: true
        }
      }),
      prisma.compra.upsert({
        where: { codigo: 'COMP007' },
        update: {},
        create: {
          codigo: 'COMP007',
          valor: 22.25,
          canal: CanalCompra.WHATSAPP,
          clienteId: clientesEjemplo[1].id,
          verificada: true
        }
      }),
      prisma.compra.upsert({
        where: { codigo: 'COMP008' },
        update: {},
        create: {
          codigo: 'COMP008',
          valor: 55.00,
          canal: CanalCompra.SUCURSAL,
          clienteId: clientesEjemplo[1].id,
          sucursalId: sucursales[0].id,
          verificada: true
        }
      }),

      // Ana López - 2 compras
      prisma.compra.upsert({
        where: { codigo: 'COMP009' },
        update: {},
        create: {
          codigo: 'COMP009',
          valor: 42.75,
          canal: CanalCompra.SUCURSAL,
          clienteId: clientesEjemplo[2].id,
          sucursalId: sucursales[3].id,
          verificada: true
        }
      }),
      prisma.compra.upsert({
        where: { codigo: 'COMP010' },
        update: {},
        create: {
          codigo: 'COMP010',
          valor: 28.30,
          canal: CanalCompra.WHATSAPP,
          clienteId: clientesEjemplo[2].id,
          verificada: true
        }
      })
    ])
    console.log(`✅ ${comprasEjemplo.length} compras de ejemplo creadas`)

    // Crear algunas participaciones de ejemplo
    console.log('🎰 Creando participaciones de ejemplo...')
    const participacionesEjemplo = await Promise.all([
      prisma.participacionRuleta.create({
        data: {
          clienteId: clientesEjemplo[0].id,
          productoId: productos[0].id, // Pierna de pollo
          reclamado: false
        }
      }),
      prisma.participacionRuleta.create({
        data: {
          clienteId: clientesEjemplo[1].id,
          productoId: productos[1].id, // Funda de leche
          reclamado: true,
          fechaReclamo: new Date()
        }
      })
    ])
    console.log(`✅ ${participacionesEjemplo.length} participaciones de ejemplo creadas`)

    console.log('🎉 ¡Seed completado exitosamente!')
    console.log('')
    console.log('📊 Resumen de datos creados:')
    console.log(`   • ${sucursales.length} sucursales`)
    console.log(`   • ${productos.length} productos de ruleta`)
    console.log(`   • 1 usuario administrador`)
    console.log(`   • ${clientesEjemplo.length} clientes de ejemplo`)
    console.log(`   • ${comprasEjemplo.length} compras de ejemplo`)
    console.log(`   • ${participacionesEjemplo.length} participaciones de ejemplo`)
    console.log('')
    console.log('🔐 Credenciales de administrador:')
    console.log('   Email: john@doe.com')
    console.log('   Password: johndoe123')

  } catch (error) {
    console.error('❌ Error durante el seed:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
