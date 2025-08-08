
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')

    // Obtener ranking basado en número de compras y valor total
    const ranking = await prisma.cliente.findMany({
      include: {
        compras: {
          where: { verificada: true }
        }
      }
    })

    // Calcular estadísticas para cada cliente
    const clientesConEstadisticas = ranking.map(cliente => {
      const comprasVerificadas = cliente.compras.filter(c => c.verificada)
      const totalCompras = comprasVerificadas.length
      const valorTotal = comprasVerificadas.reduce((sum, compra) => sum + compra.valor, 0)

      return {
        id: cliente.id,
        nombre: cliente.nombre,
        cedula: cliente.cedula,
        totalCompras,
        valorTotal,
        fechaCreacion: cliente.fechaCreacion
      }
    })

    // Filtrar solo clientes con al menos una compra
    const clientesConCompras = clientesConEstadisticas.filter(c => c.totalCompras > 0)

    // Ordenar por número de compras (descendente) y luego por valor total (descendente)
    const rankingOrdenado = clientesConCompras.sort((a, b) => {
      if (a.totalCompras !== b.totalCompras) {
        return b.totalCompras - a.totalCompras
      }
      return b.valorTotal - a.valorTotal
    })

    // Tomar solo los primeros según el límite
    const topClientes = rankingOrdenado.slice(0, limit)

    // Estadísticas generales
    const totalClientes = await prisma.cliente.count()
    const totalCompras = await prisma.compra.count({ where: { verificada: true } })
    const valorTotalGeneral = await prisma.compra.aggregate({
      where: { verificada: true },
      _sum: { valor: true }
    })

    return NextResponse.json({
      ranking: topClientes.map((cliente, index) => ({
        posicion: index + 1,
        nombre: cliente.nombre,
        totalCompras: cliente.totalCompras,
        valorTotal: Number(cliente.valorTotal.toFixed(2))
      })),
      estadisticas: {
        totalClientes,
        totalCompras,
        valorTotalGeneral: Number((valorTotalGeneral._sum.valor || 0).toFixed(2)),
        clientesConCompras: clientesConCompras.length
      }
    })

  } catch (error) {
    console.error('Error fetching ranking:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
