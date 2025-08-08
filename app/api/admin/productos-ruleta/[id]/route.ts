
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const { nombre, tipo, descripcion, precio, probabilidad } = await request.json()

    if (!nombre || !tipo) {
      return NextResponse.json(
        { error: 'Nombre y tipo son requeridos' },
        { status: 400 }
      )
    }

    const productoActualizado = await prisma.productoRuleta.update({
      where: { id },
      data: {
        nombre: nombre.trim(),
        tipo,
        descripcion: descripcion?.trim() || null,
        precio: precio || 0,
        probabilidad: probabilidad || 1.0
      }
    })

    return NextResponse.json(productoActualizado)
  } catch (error) {
    console.error('Error actualizando producto de ruleta:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    await prisma.productoRuleta.update({
      where: { id },
      data: { activo: false }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error eliminando producto de ruleta:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
