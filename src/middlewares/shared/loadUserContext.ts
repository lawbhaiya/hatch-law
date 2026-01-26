import { Request, Response, NextFunction } from "express"
import {prisma} from "../../lib/prisma.js"

export const loadUserContext = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userId = req.user?.sub
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  try {
    const [podsCreated, podsJoined] = await Promise.all([
      prisma.pod.count({ where: { createdById: userId } }),
      prisma.podMember.count({ where: { userId } }),
    ]);
    
    req.context = {
      userId,
      plan: "free", // placeholder until subscriptions exist
      podsCreated,
      podsJoined,
    }

    next()
  } catch (err) {
    console.error("loadUserContext error:", err)
    res.status(500).json({ message: "Failed to load user context" })
  }
}