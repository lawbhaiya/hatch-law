import { Router } from "express"
import authRoutes from "./auth.routes.js"
import userRoutes from "./users.routes.js"
import podsRoutes from "./pods.routes.js"

const router = Router()

router.use("/auth", authRoutes)
router.use("/users", userRoutes)
router.use("/pods", podsRoutes)

export default router
