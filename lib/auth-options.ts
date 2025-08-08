
import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Verificar horario de administración (9 PM a 7 AM)
        const now = new Date()
        const hour = now.getHours()
        const isAdminHours = hour >= 21 || hour < 7

        if (!isAdminHours) {
          throw new Error('El panel de administración solo está disponible entre 9 PM y 7 AM')
        }

        // Verificar credenciales específicas
        if (credentials.email === 'john@doe.com' && credentials.password === 'johndoe123') {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email }
          })

          if (user) {
            return {
              id: user.id,
              email: user.email,
              name: user.name,
            }
          }
        }

        return null
      }
    })
  ],
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).id = token.sub!
      }
      return session
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    }
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
}
