// services/pods/joinPod.service.ts
import { prisma } from "../../lib/prisma.js"

export const joinPodService = async (podId: string, userId: string) => {
  // Check if already a member
  const existing = await prisma.podMember.findUnique({
    where: {
      podId_userId: {
        podId,
        userId,
      },
    },
  });
  if (existing) {
    throw new Error("Already a member");
  }
  return prisma.podMember.create({
    data: {
      podId,
      userId,
      role: "member",
    },
  });
};
