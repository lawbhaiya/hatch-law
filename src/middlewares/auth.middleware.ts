import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { JwtPayload } from "jsonwebtoken"

export interface JwtUserPayload extends JwtPayload {
  sub: string
  email?: string
}

export interface AuthenticatedRequest extends Request {
  user?: JwtUserPayload
}

export const requireAuth = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const auth = req.headers.authorization

    if (!auth || !auth.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" })
    }

    const token = auth.split(" ")[1]

    const payload = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as JwtUserPayload

    req.user = payload
    next()
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" })
  }
}
