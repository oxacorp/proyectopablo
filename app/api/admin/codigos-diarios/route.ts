
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const codigos = await prisma.codigoCompraDiario.findMany({
      orderBy: { fecha: 'desc' },
      take: 10
    })

    return NextResponse.json(codigos)
  } catch (error) {
    console.error('Error obteniendo códigos diarios:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { codigo } = await request.json()

    if (!codigo) {
      return NextResponse.json(
        { error: 'Código es requerido' },
        { status: 400 }
      )
    }

    // Verificar si ya existe un código activo
    const codigoExistente = await prisma.codigoCompraDiario.findFirst({
      where: { activo: true }
    })

    if (codigoExistente) {
      // Desactivar el código anterior y crear uno nuevo
      await prisma.codigoCompraDiario.update({
        where: { id: codigoExistente.id },
        data: { activo: false }
      })
    }

    // Crear nuevo código que se activa inmediatamente
    const nuevoCodigo = await prisma.codigoCompraDiario.create({
      data: {
        codigo: codigo,
        fecha: new Date(),
        activo: true
      }
    })

    return NextResponse.json(nuevoCodigo)
  } catch (error) {
    console.error('Error creando código diario:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
