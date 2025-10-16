import NextAuth from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      name?: string | null
      email?: string | null
      image?: string | null
      creditsRemaining: number
      subscriptionPlan?: string | null
    }
  }

  interface User {
    id: string
    name?: string | null
    email?: string | null
    image?: string | null
    creditsRemaining: number
    subscriptionPlan?: string | null
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    creditsRemaining: number
    subscriptionPlan?: string | null
  }
}