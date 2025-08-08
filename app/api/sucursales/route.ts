
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function GET() {
  try {
    const sucursales = await prisma.sucursal.findMany({
      where: { activa: true },
      orderBy: { nombre: 'asc' }
    })

    return NextResponse.json({ sucursales })

  } catch (error) {
    console.error('Error fetching sucursales:', error)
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
    const { nombre, direccion } = await request.json()

    if (!nombre || !direccion) {
      return NextResponse.json(
        { message: 'Nombre y dirección son requeridos' },
        { status: 400 }
      )
    }

    const sucursal = await prisma.sucursal.create({
      data: {
        nombre: nombre.trim(),
        direccion: direccion.trim()
      }
    })

    return NextResponse.json({
      message: 'Sucursal creada exitosamente',
      sucursal
    })

  } catch (error) {
    console.error('Error creating sucursal:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
