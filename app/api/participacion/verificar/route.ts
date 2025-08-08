
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const cedula = searchParams.get('cedula')

    if (!cedula) {
      return NextResponse.json(
        { message: 'Cédula es requerida' },
        { status: 400 }
      )
    }

    // Verificar que el cliente existe
    const cliente = await prisma.cliente.findUnique({
      where: { cedula: cedula.toString() }
    })

    if (!cliente) {
      return NextResponse.json(
        { message: 'Cliente no encontrado' },
        { status: 404 }
      )
    }

    // Verificar la última participación
    const now = new Date()
    const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000)

    let canSpin = true
    let timeUntilNext = ''

    if (cliente.ultimaParticipacion) {
      const timeSinceLastSpin = now.getTime() - cliente.ultimaParticipacion.getTime()
      const twentyFourHours = 24 * 60 * 60 * 1000

      if (timeSinceLastSpin < twentyFourHours) {
        canSpin = false
        const timeRemaining = twentyFourHours - timeSinceLastSpin
        const hoursRemaining = Math.floor(timeRemaining / (60 * 60 * 1000))
        const minutesRemaining = Math.floor((timeRemaining % (60 * 60 * 1000)) / (60 * 1000))
        
        timeUntilNext = `${hoursRemaining}h ${minutesRemaining}m`
      }
    }

    return NextResponse.json({
      canSpin,
      timeUntilNext,
      cliente: {
        nombre: cliente.nombre,
        cedula: cliente.cedula,
        ultimaParticipacion: cliente.ultimaParticipacion
      }
    })

  } catch (error) {
    console.error('Error verifying participation:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
