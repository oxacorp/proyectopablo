
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    // Obtener todos los clientes con el conteo de sus compras
    const clientes = await prisma.cliente.findMany({
      include: {
        compras: {
          where: {
            verificada: true
          }
        },
        _count: {
          select: {
            compras: {
              where: {
                verificada: true
              }
            }
          }
        }
      },
      orderBy: {
        fechaCreacion: 'desc'
      }
    })

    // Formatear los datos para el frontend
    const clientesFormateados = clientes.map(cliente => ({
      id: cliente.id,
      nombre: cliente.nombre,
      telefono: cliente.telefono,
      cedula: cliente.cedula,
      email: cliente.email,
      fechaCreacion: cliente.fechaCreacion.toISOString(),
      compras: cliente._count.compras,
      ultimaParticipacion: cliente.ultimaParticipacion?.toISOString() || null
    }))

    return NextResponse.json(clientesFormateados)
  } catch (error) {
    console.error('Error fetching clients:', error)
    return NextResponse.json({ error: 'Error fetching clients' }, { status: 500 })
  }
}
