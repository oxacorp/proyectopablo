
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { codigo, cedula } = await request.json()

    if (!codigo || !cedula) {
      return NextResponse.json(
        { error: 'Código y cédula son requeridos' },
        { status: 400 }
      )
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
      return NextResponse.json(
        { error: 'Código inválido o no activo para hoy' },
        { status: 400 }
      )
    }

    // Verificar si el cliente existe
    const cliente = await prisma.cliente.findFirst({
      where: { cedula: cedula }
    })

    if (!cliente) {
      return NextResponse.json(
        { error: 'Cliente no registrado' },
        { status: 400 }
      )
    }

    // Verificar si ya participó hoy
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
      return NextResponse.json(
        { error: 'Ya participaste hoy con este código' },
        { status: 400 }
      )
    }

    // Obtener productos de la ruleta activos
    const productosActivos = await prisma.productoRuleta.findMany({
      where: { activo: true }
    })

    if (productosActivos.length === 0) {
      return NextResponse.json(
        { error: 'No hay productos disponibles en la ruleta' },
        { status: 400 }
      )
    }

    // Seleccionar producto ganador usando probabilidades
    const productosConProbabilidad = productosActivos.flatMap(producto => 
      Array(Math.round(producto.probabilidad * 10)).fill(producto)
    )
    
    const productoGanador = productosConProbabilidad[
      Math.floor(Math.random() * productosConProbabilidad.length)
    ]

    // Registrar la participación
    const participacion = await prisma.participacionRuleta.create({
      data: {
        clienteId: cliente.id,
        productoId: productoGanador.id,
        codigoUsado: codigo,
        fechaGanador: new Date(),
        reclamado: false
      },
      include: {
        producto: true
      }
    })

    return NextResponse.json({
      premio: {
        id: participacion.producto.id,
        nombre: participacion.producto.nombre,
        descripcion: participacion.producto.descripcion
      },
      participacionId: participacion.id
    })

  } catch (error) {
    console.error('Error en la ruleta:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
