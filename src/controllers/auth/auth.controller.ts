import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import {
  createUserWithPassword,
  verifyUserPassword,
  findOrCreateOAuthUser,
} from "../../services/auth.services.js";
import Status_Codes from "../../constants/status-codes.js";

export const signupController = async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;

    const user = await createUserWithPassword(email, password, name);

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    res.json({ user, token });
  } catch (err: any) {
    if (err.message === "USER_ALREADY_EXISTS") {
      return res.status(Status_Codes.CONFLICT).json({ message: "User already exists" });
    }
    res.status(Status_Codes.INTERNAL_SERVER_ERROR).json({ message: "Signup failed" });
  }
};

export const signinController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await verifyUserPassword(email, password);

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    res.json({ user, token });
  } catch (err: any) {
    if (err.message === "INVALID_CREDENTIALS") {
      return res.status(Status_Codes.BAD_REQUEST).json({ message: "Invalid credentials" });
    }
    if (err.message === "USER_NOT_FOUND") {
      return res.status(Status_Codes.BAD_REQUEST).json({ message: "User not found" });
    }
    res.status(Status_Codes.INTERNAL_SERVER_ERROR).json({ message: "Signin failed" });
  }
};

export const oauthController = async (req: Request, res: Response) => {
  try {
    const { provider, providerId, email, avatarUrl } = req.body;

    if (!email || !provider || !providerId) {
      return res.status(Status_Codes.BAD_REQUEST).json({ message: "Invalid OAuth payload" });
    }

    const user = await findOrCreateOAuthUser({
      provider,
      providerAccountId: providerId,
      email,
      avatarUrl,
    });

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    res.json({ user, token });
  } catch (err) {
    res.status(500).json({ message: "OAuth signin failed" });
  }
};
