import { Request, Response } from "express";
import {
  getUserById,
  updateUserProfile,
  deleteUserAccount,
  getUserProfileById,
} from "../services/users.services.js";
import Status_Codes from "../constants/status-codes.js";

// getownprofilecontroller, updateownprofilecontroller, deleteownaccountcontroller, getuserprofilecontroller

export const getOwnProfileController = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(Status_Codes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const userId = req.user.sub;
  // Fetch user profile from database
  const user = await getUserById(userId);
  if (!user) {
    return res.status(Status_Codes.NOT_FOUND).json({ message: "User not found" });
  }
  return res.json(user);
};

export const updateOwnProfileController = async (
  req: Request,
  res: Response
) => {
  if (!req.user) {
    return res.status(Status_Codes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const userId = req.user.sub;
  // Update user profile in database
  const { username, avatarUrl } = req.body;
  const updatedUser = await updateUserProfile(userId, { username, avatarUrl });
  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.json(updatedUser);
};

export const deleteOwnAccountController = async (
  req: Request,
  res: Response
) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const userId = req.user.sub;
  // Delete user account from database
  await deleteUserAccount(userId);
  if (!userId) {
    return res.status(Status_Codes.NOT_FOUND).json({ message: "User not found" });
  }
  return res.status(Status_Codes.NO_CONTENT).send();
};

export const getUserProfileController = async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(Status_Codes.UNAUTHORIZED).json({ message: "Unauthorized" });
  }
  const userId = req.params.id;
  // Fetch other user's profile from database
  const user = await getUserProfileById(userId);
  if (!user) {
    return res.status(Status_Codes.NOT_FOUND).json({ message: "User not found" });
  }
  return res.json(user);
};
