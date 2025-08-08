
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    // Obtener la configuración actual del sorteo
    const configuracion = await prisma.configuracionSorteo.findFirst({
      orderBy: {
        fechaActualizacion: 'desc'
      }
    })

    if (!configuracion) {
      // Si no existe configuración, crear una por defecto
      const nuevaConfiguracion = await prisma.configuracionSorteo.create({
        data: {
          tituloSorteo: "¡Gran Sorteo Navideño AVICARNES!",
          nombreSorteo: "Gran Sorteo Navideño",
          nombreMarca: "AVICARNES",
          logoUrl: "/Logo_Avicarnes.png",
          fechaInicioSorteo: new Date("2024-12-01T00:00:00.000Z"),
          fechaFinSorteo: new Date("2024-12-31T23:59:59.000Z"),
          fechaValidezSorteo: new Date("2024-12-31T23:59:59.000Z"),
          premioNavidenoTitulo: "Cena Navideña Completa",
          premioNavidenoDesc: "El cliente que acumule el mayor número de compras durante todo el año se llevará una cena navideña completa valorada en más de $200",
          premiosIncluidos: "Pavo Navideño Premium,Pernil Especial,Ensalada Premium,Pan de Jamón,Quesos Selectos,Postres Navideños",
          fechaEntregaPremio: new Date("2024-12-23T00:00:00.000Z"),
          sorteoActivo: true
        }
      })
      return NextResponse.json(nuevaConfiguracion)
    }

    return NextResponse.json(configuracion)
  } catch (error) {
    console.error('Error obteniendo configuración pública:', error)
    
    // Devolver configuración por defecto en caso de error
    return NextResponse.json({
      tituloSorteo: "¡Gran Sorteo Navideño AVICARNES!",
      nombreSorteo: "Gran Sorteo Navideño",
      nombreMarca: "AVICARNES",
      logoUrl: "/Logo_Avicarnes.png",
      sorteoActivo: true
    })
  } finally {
    await prisma.$disconnect()
  }
}
