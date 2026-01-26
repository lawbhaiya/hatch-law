import { prisma } from "../../lib/prisma.js";

// db call to delete pod details
export const deletePodService = async (podId: string) => {
  return prisma.pod.update({
    where: { uuid: podId },
    data: { status: "archived" },
  });
};