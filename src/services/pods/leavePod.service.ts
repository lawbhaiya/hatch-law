import {prisma} from "../../lib/prisma.js";

export const leavePodService = async (podId: string, userId: string) => {
  return prisma.podMember.deleteMany({
    where: {
        podId,
        userId,
    },
  });
}
