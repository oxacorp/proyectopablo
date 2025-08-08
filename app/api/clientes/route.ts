
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const { nombre, telefono, cedula, email } = await request.json()

    // Validar campos requeridos
    if (!nombre || !telefono || !cedula || !email) {
      return NextResponse.json(
        { message: 'Todos los campos son requeridos' },
        { status: 400 }
      )
    }

    // Verificar si ya existe un cliente con esa cédula
    const existingClient = await prisma.cliente.findUnique({
      where: { cedula: cedula.toString() }
    })

    if (existingClient) {
      return NextResponse.json(
        { message: 'Ya existe un cliente registrado con esta cédula' },
        { status: 409 }
      )
    }

    // Crear nuevo cliente
    const cliente = await prisma.cliente.create({
      data: {
        nombre: nombre.trim(),
        telefono: telefono.trim(),
        cedula: cedula.toString().trim(),
        email: email.trim(),
      }
    })

    return NextResponse.json({
      message: 'Cliente registrado exitosamente',
      cliente: {
        id: cliente.id,
        nombre: cliente.nombre,
        telefono: cliente.telefono,
        cedula: cliente.cedula,
        email: cliente.email
      }
    })

  } catch (error) {
    console.error('Error creating client:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const cedula = searchParams.get('cedula')

    if (cedula) {
      // Buscar cliente específico
      const cliente = await prisma.cliente.findUnique({
        where: { cedula: cedula.toString() },
        include: {
          compras: {
            orderBy: { fechaCreacion: 'desc' }
          },
          participaciones: {
            include: {
              producto: true
            },
            orderBy: { fechaGanador: 'desc' }
          }
        }
      })

      if (!cliente) {
        return NextResponse.json(
          { message: 'Cliente no encontrado' },
          { status: 404 }
        )
      }

      return NextResponse.json({ cliente })
    }

    // Listar todos los clientes
    const clientes = await prisma.cliente.findMany({
      orderBy: { fechaCreacion: 'desc' },
      take: 100
    })

    return NextResponse.json({ clientes })

  } catch (error) {
    console.error('Error fetching clients:', error)
    return NextResponse.json(
      { message: 'Error interno del servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
