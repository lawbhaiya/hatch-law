import { prisma } from "../../lib/prisma.js";

export const fetchPodById = async (podId: string) => {
  return prisma.pod.findUnique({
    where: { uuid: podId },
    include: {
      members: {
        select: {
          userId: true,
          role: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          username: true,
          avatarUrl: true,
        },
      },
    },
  });
};
