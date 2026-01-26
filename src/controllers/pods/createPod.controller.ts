import { Request, Response } from "express";
import { createPodService } from "../../services/pods/createPod.service.js";

export const createPod = async (
  req: Request,
  res: Response
) => {
  try {

    const userId = req.context?.userId;
    if (!userId) {
      return res.status(400).json({ message: "User context missing" });
    }
    const payload = req.body;
    const pod = await createPodService({
      userId,
      name: payload.name,
      description: payload.description,
      maxMembers: payload.maxMembers,
      visibility: payload.visibility,
      joinPolicy: payload.joinPolicy,
      expiryLimit: payload.expiryLimit,
      pfpUrl: payload.pfpUrl,
      coverUrl: payload.coverUrl,
      category: payload.category,
      accountabilityCadence: payload.accountabilityCadence,
      endDate: payload.endDate ?? null,
    });

    res.status(201).json(pod);
  } catch (err) {
    console.error("createPod failed:", err);
    res.status(500).json({ message: "Failed to create pod" });
  }
};