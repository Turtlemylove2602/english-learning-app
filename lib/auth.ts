import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from './prisma'
import { authConfig } from './auth.config'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  secret: "abcdefghijklmnopqrstuvwxyz123456789secretkey",
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials)
        if (!parsed.success) return null
        const { email, password } = parsed.data
        const user = await prisma.user.findUnique({
          where: { email },
          select: {
            id: true,
            email: true,
            name: true,
            password: true,
            image: true,
            level: true,
          },
        })
        if (!user || !user.password) return null
        const passwordMatch = await bcrypt.compare(password, user.password)
        if (!passwordMatch) return null
        await prisma.user.update({
          where: { id: user.id },
          data: { lastActiveAt: new Date() },
        })
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          level: user.level,
        }
      },
    }),
  ],
})