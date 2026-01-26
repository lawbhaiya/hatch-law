import { Request, Response, NextFunction } from "express"

export const requirePodMember = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userId = req.user?.sub;
  const pod = req.pod;

  if (!pod || !pod.members) {
    return res.status(400).json({ message: "Pod data missing" });
  }

  const isMember = pod.members.some((m: any) => m.userId === userId);

  if (!isMember) {
    return res.status(403).json({ message: "Not a pod member" });
  }

  next();
};
