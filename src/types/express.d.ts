import type { JwtPayload } from "jsonwebtoken"

declare global {
  namespace Express {
    interface User {
      sub: string
      email?: string
    }

    interface Request {
      user?: User
    }
  }
}

export {}
