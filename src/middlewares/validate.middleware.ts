import { ZodTypeAny } from "zod"
import { Request, Response, NextFunction } from "express"

export const validate =
  (schema: ZodTypeAny) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body)
      next()
    } catch (err: any) {
      const errors = err?.errors ?? [{ message: err.message || "Unknown validation error" }]
      return res.status(400).json({
        message: "Validation failed",
        errors,
      })
    }
  }
