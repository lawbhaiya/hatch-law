import { Request, Response, NextFunction } from "express"
import { PodRole } from "@prisma/client"

export const requirePodRole =
  (roles: PodRole[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.sub;
    const pod = req.pod;

    const member = pod.members.find((m: any) => m.userId === userId);

    if (!member || !roles.includes(member.role)) {
      return res.status(403).json({ message: "Insufficient permissions" });
    }

    next();
  };
