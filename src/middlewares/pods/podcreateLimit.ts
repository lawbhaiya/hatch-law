// middlewares/pods/podCreateLimit.ts
import {Request,  Response, NextFunction } from "express"

const PLAN_LIMITS = {
  free: 10,
  pro: 25,
  enterprise: 1000,
} as const

export const podCreateLimit = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.context || !req.context.plan || req.context.podsCreated === undefined) {
    return res.status(400).json({
      message: "Invalid request context",
    })
  }

  const { plan, podsCreated } = req.context

  const limit = PLAN_LIMITS[plan]

  if (podsCreated >= limit) {
    return res.status(403).json({
      message: "Pod creation limit reached for your plan",
    })
  }

  next()
}
