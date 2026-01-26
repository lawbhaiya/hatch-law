import {prisma} from "../../lib/prisma.js";

// db call to get pod members
export const getPodMembersService = async (podId: string) => {
  return prisma.podMember.findMany({
    where: {
        podId,
    },
    select: {
      userId: true,
        role: true,
    },
  });
}