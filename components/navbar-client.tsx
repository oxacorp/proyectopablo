
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  Menu, 
  Settings, 
  X, 
  Home, 
  Users, 
  ShoppingCart, 
  Gift, 
  Crown, 
  QrCode 
} from 'lucide-react'
import { useSession } from 'next-auth/react'

interface NavigationItem {
  name: string
  href: string
}

interface NavbarClientProps {
  navigation: NavigationItem[]
}

export function NavbarClient({ navigation }: NavbarClientProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { data: session, status } = useSession()

  return (
    <>
      {/* Admin Link for Desktop */}
      <div className="hidden lg:flex items-center">
        {status === "authenticated" && session && (
          <Link href="/admin">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-700 hover:text-red-600 hover:bg-red-50"
            >
              <Settings className="w-4 h-4 mr-2" />
              Admin
            </Button>
          </Link>
        )}
      </div>

      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="sm"
        className="lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden absolute top-16 left-0 right-0 bg-white border-t border-red-100 shadow-lg">
          <div className="py-4 px-4 space-y-2">
            {navigation?.map((item, index) => {
              const icons = [Home, Users, ShoppingCart, Gift, Crown, QrCode]
              const Icon = icons[index]
              return (
                <Link key={item?.name} href={item?.href || '#'}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-gray-700 hover:text-red-600 hover:bg-red-50"
                    onClick={() => setIsOpen(false)}
                  >
                    {Icon && <Icon className="w-4 h-4 mr-2" />}
                    {item?.name}
                  </Button>
                </Link>
              )
            })}
            {status === "authenticated" && session && (
              <Link href="/admin">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-gray-700 hover:text-red-600 hover:bg-red-50"
                  onClick={() => setIsOpen(false)}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Admin
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  )
}
