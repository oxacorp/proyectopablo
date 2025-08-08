
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, TipoProducto } from '@prisma/client'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function GET() {
  try {
    const productos = await prisma.productoRuleta.findMany({
      where: { activo: true },
      orderBy: { fechaCreacion: 'asc' }
    })

    return NextResponse.json({ productos })

  } catch (error) {
    console.error('Error fetching productos:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

export async function POST(request: NextRequest) {
  try {
    const { nombre, tipo, descripcion, probabilidad } = await request.json()

    if (!nombre || !tipo) {
      return NextResponse.json(
        { message: 'Nombre y tipo son requeridos' },
        { status: 400 }
      )
    }

    const producto = await prisma.productoRuleta.create({
      data: {
        nombre: nombre.trim(),
        tipo: tipo as TipoProducto,
        descripcion: descripcion?.trim() || null,
        probabilidad: probabilidad || 1.0
      }
    })

    return NextResponse.json({
      message: 'Producto creado exitosamente',
      producto
    })

  } catch (error) {
    console.error('Error creating producto:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
