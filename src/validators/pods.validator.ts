import z from "zod";

export const createPodSchema = z.object({
    name: z.string().min(3).max(50),
    description: z.string().max(255).optional(),
    pfpUrl: z.string().url().optional(),
    coverUrl: z.string().url().optional(),
    maxMembers: z.number().min(2).max(1000),
    visibility: z.enum(["public", "private"]),
    joinPolicy: z.enum(["open", "approval", "invite_only" ]),
    expiryLimit: z.enum(["2 weeks", "1 month", "3 months", "6 months", "1 year", "never"]),
    category: z.string().optional(),
    // category to be added later when there are themed pods 
    // category: z.enum(["exam", "focus", "project", "hobby", "fitness", "other"]).optional(),
});

export type CreatePodPayload = z.infer<typeof createPodSchema>;
