import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { currentPassword, newPassword } = await request.json();
    
    // Buscar configuración actual de admin
    let adminConfig = await prisma.configuracionAdmin.findFirst();
    
    if (!adminConfig) {
      // Si no existe configuración, crear una con la contraseña por defecto
      adminConfig = await prisma.configuracionAdmin.create({
        data: {
          password: 'AVIC2024'
        }
      });
    }
    
    // Verificar contraseña actual
    if (currentPassword !== adminConfig.password) {
      return NextResponse.json({ message: 'Contraseña actual incorrecta' }, { status: 400 });
    }
    
    // Validar nueva contraseña
    if (!newPassword || newPassword.length < 6) {
      return NextResponse.json({ message: 'La nueva contraseña debe tener al menos 6 caracteres' }, { status: 400 });
    }
    
    try {
      // Buscar o crear configuración de admin
      let adminConfig = await prisma.configuracionAdmin.findFirst();
      
      if (!adminConfig) {
        // Crear configuración inicial
        adminConfig = await prisma.configuracionAdmin.create({
          data: {
            password: newPassword,
            fechaActualizacion: new Date()
          }
        });
      } else {
        // Actualizar contraseña existente
        await prisma.configuracionAdmin.update({
          where: { id: adminConfig.id },
          data: {
            password: newPassword,
            fechaActualizacion: new Date()
          }
        });
      }
      
      return NextResponse.json({ message: 'Contraseña actualizada correctamente' });
      
    } catch (dbError) {
      console.error('Error de base de datos:', dbError);
      return NextResponse.json({ message: 'Error al actualizar en la base de datos' }, { status: 500 });
    }
    
  } catch (error) {
    console.error('Error al cambiar contraseña:', error);
    return NextResponse.json({ message: 'Error interno del servidor' }, { status: 500 });
  }
}
