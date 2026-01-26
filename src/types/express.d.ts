import type { JwtPayload } from "jsonwebtoken";

export interface JwtUserPayload extends JwtPayload {
  sub: string;
  email?: string;
}

export interface UserContext {
  userId: string;
  plan: "free" | "pro" | "enterprise";
  podsCreated: number;
  podsJoined: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtUserPayload;
      context?: UserContext;
      pod?: any;
    }
  }
}

export {};
