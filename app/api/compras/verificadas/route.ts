
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const compras = await prisma.compra.findMany({
      include: {
        cliente: {
          select: {
            nombre: true,
            telefono: true,
            cedula: true
          }
        },
        sucursal: {
          select: {
            nombre: true,
            direccion: true
          }
        }
      },
      orderBy: { fechaCreacion: 'desc' },
      take: 50 // Limitar a las últimas 50 compras
    })

    return NextResponse.json(compras)
  } catch (error) {
    console.error('Error obteniendo compras verificadas:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
