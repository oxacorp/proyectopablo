
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const formato = searchParams.get('formato') || 'pdf'

    // Obtener todos los clientes con sus compras
    const clientes = await prisma.cliente.findMany({
      include: {
        compras: {
          where: {
            verificada: true
          }
        },
        participaciones: {
          include: {
            producto: {
              select: {
                nombre: true
              }
            }
          }
        },
        _count: {
          select: {
            compras: {
              where: {
                verificada: true
              }
            },
            participaciones: true
          }
        }
      },
      orderBy: {
        fechaCreacion: 'desc'
      }
    })

    if (formato === 'excel') {
      // Generar contenido CSV que se puede abrir en Excel
      const csvHeader = 'Nombre,Cédula,Teléfono,Email,Fecha Registro,Total Compras,Valor Total,Participaciones Ruleta,Último Premio\n'
      
      const csvContent = clientes.map(cliente => {
        const valorTotal = cliente.compras.reduce((sum, compra) => sum + compra.valor, 0)
        const ultimoPremio = cliente.participaciones.length > 0 
          ? cliente.participaciones[cliente.participaciones.length - 1].producto.nombre 
          : 'Ninguno'
        
        return [
          `"${cliente.nombre}"`,
          `"${cliente.cedula}"`,
          `"${cliente.telefono}"`,
          `"${cliente.email || 'N/A'}"`,
          new Date(cliente.fechaCreacion).toLocaleDateString('es-ES'),
          cliente._count.compras,
          `$${valorTotal.toFixed(2)}`,
          cliente._count.participaciones,
          `"${ultimoPremio}"`
        ].join(',')
      }).join('\n')

      const csvData = csvHeader + csvContent

      return new NextResponse(csvData, {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="Clientes_AVICARNES_${new Date().toISOString().split('T')[0]}.csv"`
        }
      })
    } else {
      // Generar contenido de texto para PDF
      const fecha = new Date().toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })

      const pdfContent = `
REPORTE DE CLIENTES AVICARNES
============================
Fecha de generación: ${fecha}
Total de clientes registrados: ${clientes.length}

📊 RANKING DE CLIENTES (Por número de compras)
==============================================

${clientes
  .sort((a, b) => b._count.compras - a._count.compras)
  .slice(0, 20)
  .map((cliente, index) => {
    const valorTotal = cliente.compras.reduce((sum, compra) => sum + compra.valor, 0)
    const posicion = (index + 1).toString().padStart(2, '0')
    
    return `${posicion}. ${cliente.nombre}
    Cédula: ${cliente.cedula}
    Teléfono: ${cliente.telefono}
    Email: ${cliente.email || 'No registrado'}
    Compras verificadas: ${cliente._count.compras}
    Valor total: $${valorTotal.toFixed(2)}
    Participaciones en ruleta: ${cliente._count.participaciones}
    Fecha de registro: ${new Date(cliente.fechaCreacion).toLocaleDateString('es-ES')}
    ${'='.repeat(50)}`
  }).join('\n\n')}

📈 ESTADÍSTICAS GENERALES
========================
• Total de clientes: ${clientes.length}
• Clientes con compras: ${clientes.filter(c => c._count.compras > 0).length}
• Clientes que han participado en ruleta: ${clientes.filter(c => c._count.participaciones > 0).length}
• Valor total de compras: $${clientes.reduce((sum, c) => 
  sum + c.compras.reduce((compraSum, compra) => compraSum + compra.valor, 0), 0
).toFixed(2)}

🏆 TOP 5 CANDIDATOS PARA GRAN PREMIO
===================================
${clientes
  .sort((a, b) => b._count.compras - a._count.compras)
  .slice(0, 5)
  .map((cliente, index) => {
    const valorTotal = cliente.compras.reduce((sum, compra) => sum + compra.valor, 0)
    const medallas = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣']
    
    return `${medallas[index]} ${cliente.nombre}
   Compras: ${cliente._count.compras} | Valor: $${valorTotal.toFixed(2)}`
  }).join('\n')}

==========================================
© 2024 AVICARNES - Sistema de Sorteo
Reporte generado automáticamente
==========================================
`

      return new NextResponse(pdfContent, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Content-Disposition': `attachment; filename="Reporte_Clientes_AVICARNES_${new Date().toISOString().split('T')[0]}.txt"`
        }
      })
    }
  } catch (error) {
    console.error('Error exporting clients:', error)
    return NextResponse.json({ error: 'Error exporting clients' }, { status: 500 })
  }
}
