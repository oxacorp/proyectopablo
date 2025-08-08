
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const manualContent = `
MANUAL COMPLETO DE ADMINISTRACIÓN - SISTEMA AVICARNES
=====================================================

🔐 ACCESO AL SISTEMA
==================
• CLAVE DE ADMINISTRADOR: AVIC2024
• URL DE ACCESO: /admin
• DISPONIBILIDAD: 24 horas al día, 7 días de la semana

⚙️ FUNCIONALIDADES PRINCIPALES
=============================

1. 📊 GESTIÓN DE CÓDIGOS DIARIOS
   --------------------------------
   • NUEVA FUNCIONALIDAD: Generar códigos en cualquier momento
   • Los códigos se activan inmediatamente
   • Los clientes usan este código para participar en la ruleta
   • Formato sugerido: AVIC + fecha (ejemplo: AVIC041224)
   
   PASOS PARA GENERAR:
   a) Ir a la pestaña "🔑 Códigos Diarios"
   b) Escribir el código en el campo de texto
   c) Hacer clic en "Generar Código"
   d) El código estará disponible inmediatamente

2. 🎁 GESTIÓN DE PRODUCTOS DE LA RULETA
   ------------------------------------
   • Agregar productos, descuentos y cupones
   • NUEVO: Campo de precio para control interno
   • Editar productos existentes
   • Eliminar productos no deseados
   • Configurar probabilidades de cada premio
   
   CAMPOS DISPONIBLES:
   • Nombre del producto (obligatorio)
   • Tipo: Producto, Descuento o Cupón
   • Descripción (opcional)
   • Precio: Solo para control interno, NO visible en la ruleta
   • Probabilidad: 1.0 = normal, 2.0 = doble probabilidad

3. ⚙️ CONFIGURACIÓN GENERAL
   -------------------------
   • NUEVO: Cambiar nombre de la marca (se refleja en toda la web)
   • NUEVO: Cambiar logo de la marca
   • NUEVO: Nombre del sorteo personalizable
   • NUEVO: Fechas de inicio y fin del sorteo
   • Configurar título principal
   • Activar/desactivar sorteo completo

4. 🏆 CONFIGURACIÓN DEL GRAN PREMIO
   ---------------------------------
   • Cambiar título del premio principal
   • Modificar descripción detallada
   • NUEVO: Lista de premios incluidos (separados por comas)
   • Fecha de entrega del premio
   
   EJEMPLOS DE CONFIGURACIÓN:
   • "Gran Sorteo Navideño": Pavo Premium,Pernil Especial,Ensaladas
   • "Gran Sorteo Carnavalero": Cerdo Entero,Costillar Premium

5. 📊 BASE DE DATOS Y EXPORTACIÓN
   --------------------------------
   • Ver estadísticas generales
   • Ranking de clientes por compras
   • NUEVO: Exportar datos en PDF
   • NUEVO: Exportar datos en Excel
   • Solo visible para administradores

🎯 INSTRUCCIONES ESPECÍFICAS
===========================

CÓDIGO DIARIO:
• Genere un código nuevo cada día
• Comparta el código con todos los vendedores
• Los clientes necesitan este código para la ruleta
• NO se requiere código para registrar compras

PRODUCTOS DE LA RULETA:
• Mantenga entre 6-12 productos para mejor visualización
• Use nombres cortos y claros
• El precio es solo para su control, no se muestra públicamente
• Ajuste probabilidades según disponibilidad de premios

CONFIGURACIÓN DE MARCA:
• Los cambios se reflejan inmediatamente en toda la aplicación
• El logo debe ser una imagen accesible en la web
• El nombre de marca aparece en navbar, footer y títulos

GRAN PREMIO:
• Configure fechas realistas para la entrega
• Liste todos los premios incluidos separados por comas
• La descripción aparece en la página principal

📥 EXPORTACIÓN DE DATOS
======================
• Los datos se exportan en formato PDF o Excel
• Incluye información completa de clientes y compras
• Solo accesible desde el panel de administración
• Los archivos se descargan automáticamente

🔧 SOLUCIÓN DE PROBLEMAS
========================

❓ Los cambios no se reflejan en la web:
→ Los cambios de configuración son inmediatos
→ Actualice la página si es necesario

❓ Los clientes no pueden participar:
→ Verifique que haya un código activo
→ Confirme que el sorteo esté activado

❓ Error al generar códigos:
→ Use solo letras y números
→ Evite caracteres especiales

❓ Productos no aparecen en la ruleta:
→ Verifique que estén marcados como "activos"
→ Confirme que tienen probabilidad mayor a 0

📞 CONTACTO TÉCNICO
==================
Para soporte técnico avanzado o problemas del sistema,
contacte al desarrollador del sistema.

© 2024 AVICARNES - Sistema de Sorteo v4.0
Manual actualizado: Enero 2025
==========================================
`

    // Crear respuesta con el contenido como texto plano para descarga
    const response = new NextResponse(manualContent, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': 'attachment; filename="Manual_Administrador_AVICARNES_Completo.txt"'
      }
    })

    return response
  } catch (error) {
    console.error('Error generating manual:', error)
    return NextResponse.json({ error: 'Error generating manual' }, { status: 500 })
  }
}
