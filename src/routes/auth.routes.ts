
import { Router } from "express"
import {
  signupController,
  signinController,
  oauthController,
  meController,
} from "../controllers/auth/auth.controller.js"
import { requireAuth } from "../middlewares/auth/auth.middleware.js"
import { validate } from "../middlewares/shared/validate.middleware.js"
import {
  signupSchema,
  signinSchema,
} from "../validators/auth.validator.js"

const router = Router()

// public
router.post("/signup", validate(signupSchema), signupController)
router.post("/signin", validate(signinSchema), signinController)
router.post("/oauth/callback", oauthController)


export default router
