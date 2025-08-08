
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const productos = await prisma.productoRuleta.findMany({
      where: { activo: true },
      orderBy: { fechaCreacion: 'desc' }
    })

    return NextResponse.json(productos)
  } catch (error) {
    console.error('Error obteniendo productos de ruleta:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

export async function POST(request: NextRequest) {
  try {
    const { nombre, tipo, descripcion, precio, probabilidad } = await request.json()

    if (!nombre || !tipo) {
      return NextResponse.json(
        { error: 'Nombre y tipo son requeridos' },
        { status: 400 }
      )
    }

    const nuevoProducto = await prisma.productoRuleta.create({
      data: {
        nombre: nombre.trim(),
        tipo,
        descripcion: descripcion?.trim() || null,
        precio: precio || 0,
        probabilidad: probabilidad || 1.0,
        activo: true
      }
    })

    return NextResponse.json(nuevoProducto)
  } catch (error) {
    console.error('Error creando producto de ruleta:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

