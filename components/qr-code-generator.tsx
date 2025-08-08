
'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { Download, Share2, QrCode, Printer } from 'lucide-react'
import { motion } from 'framer-motion'

export function QRCodeGenerator() {
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [siteUrl, setSiteUrl] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { toast } = useToast()

  useEffect(() => {
    // Solo establecer la URL del sitio en el cliente
    if (typeof window !== 'undefined') {
      setSiteUrl(window.location.origin)
    }
  }, [])

  useEffect(() => {
    if (siteUrl) {
      generateQRCode()
    }
  }, [siteUrl])

  const generateQRCode = async () => {
    setIsGenerating(true)
    try {
      // Usando QR Server API para generar el código QR
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(siteUrl)}&bgcolor=FFFFFF&color=DC2626`
      setQrCodeUrl(qrUrl)
      
      toast({
        title: "Código QR generado",
        description: "El código QR ha sido generado exitosamente.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo generar el código QR.",
        variant: "destructive"
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadQR = async () => {
    if (!qrCodeUrl) return

    try {
      const response = await fetch(qrCodeUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      
      const link = document.createElement('a')
      link.href = url
      link.download = 'avicarnes-sorteo-qr.png'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      
      toast({
        title: "Descarga iniciada",
        description: "El código QR se está descargando.",
      })
    } catch (error) {
      toast({
        title: "Error en descarga",
        description: "No se pudo descargar el código QR.",
        variant: "destructive"
      })
    }
  }

  const shareQR = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AVICARNES - Sorteo Navideño',
          text: '¡Participa en nuestro sorteo navideño!',
          url: siteUrl,
        })
      } catch (error) {
        // Fallback to copying URL
        copyToClipboard()
      }
    } else {
      copyToClipboard()
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(siteUrl).then(() => {
      toast({
        title: "URL copiada",
        description: "La URL del sorteo ha sido copiada al portapapeles.",
      })
    })
  }

  const printQR = () => {
    if (!qrCodeUrl) return

    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>AVICARNES - Código QR</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              text-align: center;
              padding: 20px;
              background: white;
            }
            .header {
              margin-bottom: 20px;
            }
            .logo {
              font-size: 24px;
              font-weight: bold;
              color: #dc2626;
              margin-bottom: 10px;
            }
            .subtitle {
              font-size: 18px;
              color: #666;
              margin-bottom: 30px;
            }
            .qr-container {
              display: inline-block;
              padding: 20px;
              border: 3px solid #dc2626;
              border-radius: 10px;
              margin-bottom: 20px;
            }
            .footer {
              margin-top: 30px;
              font-size: 14px;
              color: #666;
            }
            .instructions {
              background: #f8f9fa;
              padding: 15px;
              border-radius: 8px;
              margin: 20px 0;
              text-align: left;
              max-width: 400px;
              margin-left: auto;
              margin-right: auto;
            }
            @media print {
              body { margin: 0; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">AVICARNES</div>
            <div class="subtitle">Sorteo Navideño 2024</div>
          </div>
          <div class="qr-container">
            <img src="${qrCodeUrl}" alt="Código QR AVICARNES" />
          </div>
          <div class="instructions">
            <h3>📱 Instrucciones:</h3>
            <ol>
              <li>Escanea este código QR con tu celular</li>
              <li>Regístrate con tus datos</li>
              <li>Registra tus compras</li>
              <li>¡Participa en la ruleta cada 24 horas!</li>
            </ol>
          </div>
          <div class="footer">
            <p><strong>Gran Premio:</strong> Cena Navideña para 5 personas</p>
            <p><strong>Vigencia:</strong> Hasta el 31 de diciembre de 2024</p>
            <p>🏪 Válido en todas nuestras sucursales</p>
          </div>
        </body>
        </html>
      `)
      printWindow.document.close()
      printWindow.print()
    }
  }

  return (
    <div className="space-y-8">
      {/* Código QR Principal */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="border-0 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-900 flex items-center justify-center gap-2">
              <QrCode className="w-6 h-6 text-red-500" />
              Código QR del Sorteo
            </CardTitle>
            <CardDescription>
              Código QR para acceso rápido desde dispositivos móviles
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            {qrCodeUrl ? (
              <div className="flex justify-center">
                <div className="bg-white p-6 rounded-2xl shadow-lg border-4 border-red-100">
                  <img
                    src={qrCodeUrl}
                    alt="Código QR AVICARNES Sorteo"
                    className="w-80 h-80 object-contain"
                  />
                </div>
              </div>
            ) : (
              <div className="flex justify-center">
                <div className="w-80 h-80 bg-gray-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">
                      {isGenerating ? 'Generando código QR...' : 'Código QR no disponible'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-gray-50 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-sm text-gray-600 font-medium mb-2">URL del sorteo:</p>
              <p className="text-xs text-gray-800 bg-white px-3 py-2 rounded border break-all">
                {siteUrl}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={downloadQR}
                disabled={!qrCodeUrl}
                className="avicarnes-gradient text-white hover:opacity-90"
              >
                <Download className="w-4 h-4 mr-2" />
                Descargar QR
              </Button>
              
              <Button
                onClick={shareQR}
                disabled={!qrCodeUrl}
                variant="outline"
                className="border-red-500 text-red-500 hover:bg-red-50"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Compartir
              </Button>
              
              <Button
                onClick={printQR}
                disabled={!qrCodeUrl}
                variant="outline"
                className="border-yellow-500 text-yellow-600 hover:bg-yellow-50"
              >
                <Printer className="w-4 h-4 mr-2" />
                Imprimir
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Instrucciones de uso */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">
              📋 Instrucciones de Uso
            </CardTitle>
            <CardDescription>
              Cómo usar el código QR en tus sucursales
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Para los clientes:
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                      1
                    </div>
                    <p className="text-gray-600">
                      Abre la cámara de tu celular o una app de códigos QR
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                      2
                    </div>
                    <p className="text-gray-600">
                      Escanea el código QR ubicado en la sucursal
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                      3
                    </div>
                    <p className="text-gray-600">
                      Regístrate y participa en el sorteo navideño
                    </p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Para la sucursal:
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                      1
                    </div>
                    <p className="text-gray-600">
                      Descarga e imprime el código QR en tamaño visible
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                      2
                    </div>
                    <p className="text-gray-600">
                      Coloca el código en un lugar visible para los clientes
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm font-bold mt-1">
                      3
                    </div>
                    <p className="text-gray-600">
                      Invita a los clientes a escanear y participar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Ubicaciones sugeridas */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card className="border-0 shadow-lg bg-yellow-50">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">
              📍 Lugares Recomendados
            </CardTitle>
            <CardDescription>
              Mejores ubicaciones para colocar el código QR en tu sucursal
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                '🚪 Entrada principal',
                '🛒 Área de cajas',
                '🥩 Vitrina de productos',
                '📋 Área de espera'
              ].map((ubicacion, index) => (
                <div key={index} className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <p className="text-gray-700 font-medium">{ubicacion}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-white/70 rounded-lg p-4">
              <p className="text-sm text-gray-600 text-center">
                💡 <strong>Consejo:</strong> Asegúrate de que el código QR esté a la altura de los ojos 
                y con buena iluminación para facilitar el escaneo.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
