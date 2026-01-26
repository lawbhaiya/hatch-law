import { prisma } from "../../lib/prisma.js";
import { calculateExpiry, ExpiryLimit } from "../../utils/date.utils.js";

type UpdatePodInput = {
  name?: string;
  description?: string;
  visibility?: "public" | "private";
  joinPolicy?: "open" | "approval" | "invite_only";
  maxMembers?: number;
  category?: string;
  accountabilityCadence?: "daily" | "weekly" | "custom";
  podPfp?: string ;
  coverImage?: string;
  status?: "active" | "archived" | "expired";
  expiryLimit?: ExpiryLimit;
};

export const updatePodService = async (
  podId: string,
  data: UpdatePodInput
) => {
  const updateData: Partial<any> = { ...data };

  if (data.expiryLimit) {
    const pod = await prisma.pod.findUnique({
      where: { uuid: podId },
      select: { accountabilityStartDate: true },
    });

    if (!pod) {
      throw new Error("Pod not found");
    }

    updateData.accountabilityEndDate = calculateExpiry(
      pod.accountabilityStartDate,
      data.expiryLimit
    );

    delete updateData.expiryLimit;
  }

  return prisma.pod.update({
    where: { uuid: podId },
    data: updateData,
  });
};
