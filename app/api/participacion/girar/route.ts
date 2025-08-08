
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { cedula } = await request.json()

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

    // Verificar si puede participar (24 horas)
    const now = new Date()
    if (cliente.ultimaParticipacion) {
      const timeSinceLastSpin = now.getTime() - cliente.ultimaParticipacion.getTime()
      const twentyFourHours = 24 * 60 * 60 * 1000

      if (timeSinceLastSpin < twentyFourHours) {
        const timeRemaining = twentyFourHours - timeSinceLastSpin
        const hoursRemaining = Math.floor(timeRemaining / (60 * 60 * 1000))
        const minutesRemaining = Math.floor((timeRemaining % (60 * 60 * 1000)) / (60 * 1000))
        
        return NextResponse.json(
          { 
            message: `Debes esperar ${hoursRemaining}h ${minutesRemaining}m para volver a participar`,
            canSpin: false 
          },
          { status: 429 }
        )
      }
    }

    // Obtener productos activos de la ruleta
    const productos = await prisma.productoRuleta.findMany({
      where: { activo: true }
    })

    if (productos.length === 0) {
      return NextResponse.json(
        { message: 'No hay productos disponibles en la ruleta' },
        { status: 404 }
      )
    }

    // Seleccionar producto basado en probabilidades
    const totalProbabilidad = productos.reduce((sum, p) => sum + p.probabilidad, 0)
    const random = Math.random() * totalProbabilidad
    
    let acumulada = 0
    let productoGanador = productos[0] // fallback
    
    for (const producto of productos) {
      acumulada += producto.probabilidad
      if (random <= acumulada) {
        productoGanador = producto
        break
      }
    }

    // Registrar la participación
    const participacion = await prisma.participacionRuleta.create({
      data: {
        clienteId: cliente.id,
        productoId: productoGanador.id
      }
    })

    // Actualizar la última participación del cliente
    await prisma.cliente.update({
      where: { id: cliente.id },
      data: { ultimaParticipacion: now }
    })

    return NextResponse.json({
      message: 'Participación exitosa',
      premio: {
        id: productoGanador.id,
        nombre: productoGanador.nombre,
        descripcion: productoGanador.descripcion,
        tipo: productoGanador.tipo
      },
      participacion: {
        id: participacion.id,
        fechaGanador: participacion.fechaGanador
      }
    })

  } catch (error) {
    console.error('Error processing spin:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
