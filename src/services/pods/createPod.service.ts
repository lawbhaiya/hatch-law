import { prisma } from "../../lib/prisma.js";
import { calculateExpiry, ExpiryLimit } from "../../utils/date.utils.js";

interface CreatePodInput {
  userId: string;
  name: string;
  description?: string;
  maxMembers: number;
  visibility: "public" | "private";
  joinPolicy: "open" | "approval" | "invite_only";
  expiryLimit: ExpiryLimit;
  pfpUrl?: string;
  coverUrl?: string;
  category?: string;
  accountabilityCadence: "daily" | "weekly" | "custom";
  endDate: Date | null;
}

export const createPodService = async (input: CreatePodInput) => {
  const startDate = new Date();
  const endDate = calculateExpiry(startDate, input.expiryLimit) ?? startDate;

  return prisma.pod.create({
    data: {
      name: input.name,
      description: input.description || "",
      maxMembers: input.maxMembers,
      visibility: input.visibility,
      joinPolicy: input.joinPolicy,
      accountabilityStartDate: startDate,
      accountabilityEndDate: endDate,
      createdById: input.userId,
      podPfp: input.pfpUrl ?? null,
      coverImage: input.coverUrl ?? null,
      category: input.category || "",
      members: {
        create: {
          userId: input.userId,
          role: "owner",
        },
      },
      accountabilityCadence: input.accountabilityCadence,
    },
  });
};