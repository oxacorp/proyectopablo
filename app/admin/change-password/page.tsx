'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, Key, Shield, CheckCircle2, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function ChangePasswordPage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validaciones
    if (newPassword !== confirmPassword) {
      setError('Las contraseñas nuevas no coinciden');
      return;
    }

    if (newPassword.length < 6) {
      setError('La nueva contraseña debe tener al menos 6 caracteres');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        toast({
          title: "✅ Contraseña actualizada",
          description: "La contraseña de administrador ha sido cambiada exitosamente"
        });
        
        setTimeout(() => {
          router.push('/admin');
        }, 1500);
      } else {
        setError(data.message || 'Error al cambiar la contraseña');
      }
    } catch (error) {
      console.error('Error:', error);
      setError('Error de conexión. Intente nuevamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-red-100 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header con botón de regreso */}
          <div className="mb-8">
            <Link href="/admin">
              <Button variant="outline" className="mb-4 border-red-500 text-red-600 hover:bg-red-50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver al Panel
              </Button>
            </Link>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg border-0">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-red-500 to-yellow-500 p-3 rounded-full">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-yellow-500 bg-clip-text text-transparent">
                    Cambiar Contraseña
                  </h1>
                  <p className="text-gray-600">Modifique la clave de acceso del panel de administración</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50">
            <CardHeader className="bg-gradient-to-r from-red-600 to-yellow-500 text-white rounded-t-lg">
              <CardTitle className="flex items-center text-2xl">
                <Key className="w-6 h-6 mr-3" />
                Configuración de Seguridad
              </CardTitle>
              <CardDescription className="text-red-100 text-lg">
                Establezca una nueva contraseña segura para el acceso administrativo
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6 p-8">
              <Alert className="border-blue-200 bg-blue-50">
                <Shield className="h-5 w-5 text-blue-600" />
                <AlertDescription className="text-blue-800 font-medium">
                  <strong>Recomendaciones de seguridad:</strong>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• Use al menos 6 caracteres</li>
                    <li>• Combine letras, números y símbolos</li>
                    <li>• Evite información personal</li>
                    <li>• No comparta esta contraseña</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword" className="text-gray-700 font-semibold">
                    🔒 Contraseña Actual
                  </Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Ingrese su contraseña actual"
                    className="h-12 text-lg border-2 border-gray-300 focus:border-red-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="text-gray-700 font-semibold">
                    🔑 Nueva Contraseña
                  </Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Ingrese la nueva contraseña"
                    className="h-12 text-lg border-2 border-gray-300 focus:border-red-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-gray-700 font-semibold">
                    ✅ Confirmar Nueva Contraseña
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repita la nueva contraseña"
                    className="h-12 text-lg border-2 border-gray-300 focus:border-red-500"
                    required
                  />
                </div>

                {error && (
                  <Alert variant="destructive" className="border-red-300">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription className="font-medium">{error}</AlertDescription>
                  </Alert>
                )}

                <div className="flex space-x-4 pt-4">
                  <Link href="/admin" className="flex-1">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-12 text-lg border-2 border-gray-300 hover:bg-gray-50"
                    >
                      Cancelar
                    </Button>
                  </Link>
                  
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-gradient-to-r from-red-600 to-yellow-500 hover:from-red-700 hover:to-yellow-600 h-12 text-lg font-semibold"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Cambiando...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-5 h-5 mr-2" />
                        Cambiar Contraseña
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
