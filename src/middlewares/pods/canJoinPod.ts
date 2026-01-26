import { Request, Response, NextFunction } from "express"

export const canJoinPod = (req: Request, res: Response, next: NextFunction) => {
  const pod = req.pod;
  const userId = req.user?.sub;

  const alreadyMember = pod.members.some((m: any) => m.userId === userId);
  if (alreadyMember) {
    return res.status(400).json({ message: "Already a member" });
  }

  if (pod.visibility === "private" && pod.joinPolicy !== "open") {
    return res.status(403).json({ message: "Invite required" });
  }

  if (pod.members.length >= pod.maxMembers) {
    return res.status(403).json({ message: "Pod is full" });
  }

  next();
};
