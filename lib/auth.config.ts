import type { NextAuthConfig } from 'next-auth'

export const authConfig = {
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }: { auth: any; request: any }) {
      const isLoggedIn = !!auth?.user
      const protectedPaths = ['/dashboard', '/grammar', '/vocabulary', '/reading', '/writing', '/quiz']
      const isProtected = protectedPaths.some((path: string) => nextUrl.pathname.startsWith(path))
      if (isProtected) return isLoggedIn
      return true
    },
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        token.id = user.id
        token.level = user.level
      }
      return token
    },
    async session({ session, token }: { session: any; token: any }) {
      if (token && session.user) {
        session.user.id = token.id
        session.user.level = token.level
      }
      return session
    },
  },
  session: { strategy: 'jwt' as const, maxAge: 30 * 24 * 60 * 60 },
  providers: [],
} satisfies NextAuthConfig