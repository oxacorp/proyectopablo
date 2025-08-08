
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, CanalCompra } from '@prisma/client'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { cedula, codigoCompra, codigoDiario, valor, canal, sucursalId } = await request.json()

    // Validar campos requeridos
    if (!cedula || !codigoCompra || !codigoDiario || !valor || !canal) {
      return NextResponse.json(
        { message: 'Todos los campos son requeridos' },
        { status: 400 }
      )
    }

    // Validar valor mínimo
    if (parseFloat(valor) < 15) {
      return NextResponse.json(
        { message: 'El valor mínimo de compra debe ser $15' },
        { status: 400 }
      )
    }

    // Validar código diario
    const hoy = new Date()
    hoy.setHours(0, 0, 0, 0)
    const manana = new Date(hoy)
    manana.setDate(manana.getDate() + 1)

    const codigoValidoHoy = await prisma.codigoCompraDiario.findFirst({
      where: {
        codigo: codigoDiario.toString().trim(),
        fecha: {
          gte: hoy,
          lt: manana
        },
        activo: true
      }
    })

    if (!codigoValidoHoy) {
      return NextResponse.json(
        { message: 'Código del día inválido o expirado. Solo puedes registrar compras el mismo día con el código válido.' },
        { status: 400 }
      )
    }

    // Verificar que el cliente existe
    const cliente = await prisma.cliente.findUnique({
      where: { cedula: cedula.toString() }
    })

    if (!cliente) {
      return NextResponse.json(
        { message: 'Cliente no encontrado. Debes registrarte primero.' },
        { status: 404 }
      )
    }

    // Verificar que el código de compra no haya sido usado
    const existingCompra = await prisma.compra.findUnique({
      where: { codigo: codigoCompra.toString() }
    })

    if (existingCompra) {
      return NextResponse.json(
        { message: 'Este código de compra ya ha sido registrado' },
        { status: 409 }
      )
    }

    // Verificar si la sucursal existe (si es compra por sucursal)
    if (canal === 'SUCURSAL' && sucursalId) {
      const sucursal = await prisma.sucursal.findUnique({
        where: { id: sucursalId }
      })

      if (!sucursal) {
        return NextResponse.json(
          { message: 'Sucursal no válida' },
          { status: 400 }
        )
      }
    }

    // Crear la compra
    const compra = await prisma.compra.create({
      data: {
        codigo: codigoCompra.toString().trim(),
        valor: parseFloat(valor),
        canal: canal as CanalCompra,
        clienteId: cliente.id,
        sucursalId: canal === 'SUCURSAL' ? sucursalId : null,
        verificada: true // Por ahora todas las compras se marcan como verificadas
      },
      include: {
        cliente: true,
        sucursal: true
      }
    })

    return NextResponse.json({
      message: 'Compra registrada exitosamente',
      compra: {
        id: compra.id,
        codigo: compra.codigo,
        valor: compra.valor,
        canal: compra.canal,
        fechaCreacion: compra.fechaCreacion,
        cliente: {
          nombre: compra.cliente.nombre,
          cedula: compra.cliente.cedula
        },
        sucursal: compra.sucursal ? {
          nombre: compra.sucursal.nombre,
          direccion: compra.sucursal.direccion
        } : null
      }
    })

  } catch (error) {
    console.error('Error creating purchase:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const cedula = searchParams.get('cedula')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    const skip = (page - 1) * limit

    let whereClause = {}

    if (cedula) {
      const cliente = await prisma.cliente.findUnique({
        where: { cedula: cedula.toString() }
      })

      if (!cliente) {
        return NextResponse.json(
          { message: 'Cliente no encontrado' },
          { status: 404 }
        )
      }

      whereClause = { clienteId: cliente.id }
    }

    const [compras, total] = await Promise.all([
      prisma.compra.findMany({
        where: whereClause,
        include: {
          cliente: true,
          sucursal: true
        },
        orderBy: { fechaCreacion: 'desc' },
        skip,
        take: limit
      }),
      prisma.compra.count({ where: whereClause })
    ])

    return NextResponse.json({
      compras: compras.map(compra => ({
        id: compra.id,
        codigo: compra.codigo,
        valor: compra.valor,
        canal: compra.canal,
        fechaCreacion: compra.fechaCreacion,
        verificada: compra.verificada,
        cliente: {
          nombre: compra.cliente.nombre,
          cedula: compra.cliente.cedula
        },
        sucursal: compra.sucursal ? {
          nombre: compra.sucursal.nombre,
          direccion: compra.sucursal.direccion
        } : null
      })),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching purchases:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
