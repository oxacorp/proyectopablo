
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    // Obtener todas las compras con información del cliente
    const compras = await prisma.compra.findMany({
      include: {
        cliente: {
          select: {
            nombre: true,
            cedula: true
          }
        },
        sucursal: {
          select: {
            nombre: true
          }
        }
      },
      orderBy: {
        fechaCreacion: 'desc'
      }
    })

    // Formatear los datos para el frontend
    const comprasFormateadas = compras.map(compra => ({
      id: compra.id,
      codigo: compra.codigo,
      valor: compra.valor,
      clienteNombre: compra.cliente.nombre,
      clienteCedula: compra.cliente.cedula,
      sucursal: compra.sucursal?.nombre || 'WhatsApp',
      fechaCreacion: compra.fechaCreacion.toISOString(),
      verificada: compra.verificada
    }))

    return NextResponse.json(comprasFormateadas)
  } catch (error) {
    console.error('Error fetching purchases:', error)
    return NextResponse.json({ error: 'Error fetching purchases' }, { status: 500 })
  }
}
