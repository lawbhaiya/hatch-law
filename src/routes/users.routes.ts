// get user profiles, get own bio, patch own bio, delete own account, etc.

import { Router } from "express"
import { requireAuth } from "../middlewares/auth/auth.middleware.js"
import {
  getOwnProfileController,
  updateOwnProfileController,
  deleteOwnAccountController,
  getUserProfileController,
} from "../controllers/user.controllers.js"
import { validate } from "../middlewares/shared/validate.middleware.js"
import { updateUserSchema } from "../validators/users.validator.js"

const router = Router()

// protected routes for user profiles 
router.get("/@me", requireAuth, getOwnProfileController)
router.patch("/@me", validate(updateUserSchema), requireAuth, updateOwnProfileController)
router.delete("/@me", requireAuth, deleteOwnAccountController)
router.get("/profile/:id", requireAuth, getUserProfileController)


export default router
