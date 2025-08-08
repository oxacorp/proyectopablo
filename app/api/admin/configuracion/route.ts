
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    let configuracion = await prisma.configuracionSorteo.findFirst()

    if (!configuracion) {
      // Crear configuración por defecto si no existe
      configuracion = await prisma.configuracionSorteo.create({
        data: {
          tituloSorteo: "¡Gran Sorteo Navideño AVICARNES!",
          nombreMarca: "AVICARNES",
          logoUrl: "/Logo_Avicarnes.png",
          fechaValidezSorteo: new Date("2024-12-31T23:59:59.000Z"),
          premioNavidenoTitulo: "Cena Navideña Completa",
          premioNavidenoDesc: "El cliente que acumule el mayor número de compras durante todo el año se llevará una cena navideña completa valorada en más de $200",
          premiosIncluidos: "Pavo Navideño Premium,Pernil Especial,Ensalada Premium,Pan de Jamón,Quesos Selectos,Postres Navideños",
          fechaEntregaPremio: new Date("2024-12-23T00:00:00.000Z"),
          sorteoActivo: true
        }
      })
    }

    return NextResponse.json(configuracion)
  } catch (error) {
    console.error('Error obteniendo configuración:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { 
      tituloSorteo,
      nombreMarca,
      logoUrl,
      fechaValidezSorteo, 
      premioNavidenoTitulo, 
      premioNavidenoDesc, 
      premiosIncluidos,
      fechaEntregaPremio, 
      sorteoActivo 
    } = await request.json()

    let configuracion = await prisma.configuracionSorteo.findFirst()

    if (configuracion) {
      configuracion = await prisma.configuracionSorteo.update({
        where: { id: configuracion.id },
        data: {
          tituloSorteo: tituloSorteo || configuracion.tituloSorteo,
          nombreMarca: nombreMarca || configuracion.nombreMarca,
          logoUrl: logoUrl || configuracion.logoUrl,
          fechaValidezSorteo: fechaValidezSorteo ? new Date(fechaValidezSorteo) : configuracion.fechaValidezSorteo,
          premioNavidenoTitulo: premioNavidenoTitulo || configuracion.premioNavidenoTitulo,
          premioNavidenoDesc: premioNavidenoDesc || configuracion.premioNavidenoDesc,
          premiosIncluidos: premiosIncluidos || configuracion.premiosIncluidos,
          fechaEntregaPremio: fechaEntregaPremio ? new Date(fechaEntregaPremio) : configuracion.fechaEntregaPremio,
          sorteoActivo: sorteoActivo !== undefined ? sorteoActivo : configuracion.sorteoActivo
        }
      })
    } else {
      configuracion = await prisma.configuracionSorteo.create({
        data: {
          tituloSorteo: tituloSorteo || "¡Gran Sorteo Navideño AVICARNES!",
          nombreMarca: nombreMarca || "AVICARNES",
          logoUrl: logoUrl || "/Logo_Avicarnes.png",
          fechaValidezSorteo: fechaValidezSorteo ? new Date(fechaValidezSorteo) : new Date("2024-12-31T23:59:59.000Z"),
          premioNavidenoTitulo: premioNavidenoTitulo || "Cena Navideña Completa",
          premioNavidenoDesc: premioNavidenoDesc || "El cliente que acumule el mayor número de compras durante todo el año se llevará una cena navideña completa valorada en más de $200",
          premiosIncluidos: premiosIncluidos || "Pavo Navideño Premium,Pernil Especial,Ensalada Premium,Pan de Jamón,Quesos Selectos,Postres Navideños",
          fechaEntregaPremio: fechaEntregaPremio ? new Date(fechaEntregaPremio) : new Date("2024-12-23T00:00:00.000Z"),
          sorteoActivo: sorteoActivo !== undefined ? sorteoActivo : true
        }
      })
    }

    return NextResponse.json(configuracion)
  } catch (error) {
    console.error('Error actualizando configuración:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
