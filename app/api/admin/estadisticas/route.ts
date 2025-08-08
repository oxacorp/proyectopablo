
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth-options'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    // Verificar autenticación
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json(
        { message: 'No autorizado' },
        { status: 401 }
      )
    }

    // Verificar horario de administración
    const now = new Date()
    const hour = now.getHours()
    const isAdminHours = hour >= 21 || hour < 7

    if (!isAdminHours) {
      return NextResponse.json(
        { message: 'Fuera del horario de administración' },
        { status: 403 }
      )
    }

    // Obtener estadísticas
    const [
      totalClientes,
      totalCompras,
      valorTotalResult,
      participacionesRecientes
    ] = await Promise.all([
      prisma.cliente.count(),
      prisma.compra.count({ where: { verificada: true } }),
      prisma.compra.aggregate({
        where: { verificada: true },
        _sum: { valor: true }
      }),
      prisma.participacionRuleta.count({
        where: {
          fechaGanador: {
            gte: new Date(Date.now() - 24 * 60 * 60 * 1000) // Últimas 24 horas
          }
        }
      })
    ])

    const estadisticas = {
      totalClientes,
      totalCompras,
      valorTotalCompras: Number((valorTotalResult._sum.valor || 0).toFixed(2)),
      participacionesRecientes
    }

    return NextResponse.json({ estadisticas })

  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
