import { Router } from "express"
import authRoutes from "./auth.routes.ts"
import userRoutes from "./users.routes.ts"

const router = Router()

router.use("/auth", authRoutes)
router.use("/users", userRoutes)

export default router
