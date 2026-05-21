import NextAuth from 'next-auth'
import { authConfig } from '@/lib/auth.config'

export default NextAuth({
  ...authConfig,
  secret: "abcdefghijklmnopqrstuvwxyz123456789secretkey",
}).auth

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}