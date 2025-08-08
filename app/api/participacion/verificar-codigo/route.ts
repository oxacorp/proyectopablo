
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const codigo = searchParams.get('codigo')
    const cedula = searchParams.get('cedula')

    if (!codigo || !cedula) {
      return NextResponse.json({
        canSpin: false,
        message: 'Código y cédula son requeridos'
      })
    }

    // Verificar si el código del día existe y está activo
    const codigoDiario = await prisma.codigoCompraDiario.findFirst({
      where: {
        codigo: codigo,
        activo: true,
        fecha: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
          lte: new Date(new Date().setHours(23, 59, 59, 999))
        }
      }
    })

    if (!codigoDiario) {
      return NextResponse.json({
        canSpin: false,
        message: 'Código inválido o no activo para hoy'
      })
    }

    // Verificar si el cliente existe
    const cliente = await prisma.cliente.findFirst({
      where: { cedula: cedula }
    })

    if (!cliente) {
      return NextResponse.json({
        canSpin: false,
        message: 'Cliente no registrado. Por favor regístrate primero.'
      })
    }

    // Verificar si ya participó hoy con este código
    const hoy = new Date()
    hoy.setHours(0, 0, 0, 0)
    const manana = new Date(hoy)
    manana.setDate(manana.getDate() + 1)

    const participacionHoy = await prisma.participacionRuleta.findFirst({
      where: {
        clienteId: cliente.id,
        codigoUsado: codigo,
        fechaGanador: {
          gte: hoy,
          lt: manana
        }
      }
    })

    if (participacionHoy) {
      return NextResponse.json({
        canSpin: false,
        message: 'Ya participaste hoy con este código'
      })
    }

    return NextResponse.json({
      canSpin: true,
      message: 'Puedes participar en la ruleta'
    })

  } catch (error) {
    console.error('Error verificando código:', error)
    return NextResponse.json({
      canSpin: false,
      message: 'Error interno del servidor'
    })
  }
}
