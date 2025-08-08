
import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: Request) {
  try {
    const { password } = await request.json()

    if (!password) {
      return NextResponse.json({ message: 'Contraseña requerida' }, { status: 400 })
    }

    // Buscar configuración de admin
    let adminConfig = await prisma.configuracionAdmin.findFirst()

    if (!adminConfig) {
      // Si no existe configuración, crear una con la contraseña por defecto
      adminConfig = await prisma.configuracionAdmin.create({
        data: {
          password: 'AVIC2024'
        }
      })
    }

    // Verificar contraseña
    if (password === adminConfig.password) {
      return NextResponse.json({ message: 'Contraseña válida', valid: true })
    } else {
      return NextResponse.json({ message: 'Contraseña incorrecta', valid: false }, { status: 401 })
    }

  } catch (error) {
    console.error('Error verificando contraseña:', error)
    return NextResponse.json({ message: 'Error interno del servidor' }, { status: 500 })
  }
}
