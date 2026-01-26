import { Request, Response } from "express";
import { joinPodService } from "../../services/pods/joinPod.service.js";

export const joinPod = async (req: Request, res: Response) => {
  try {
    const podId = req.pod.uuid;
    const userId = req.user?.sub;
    if (!userId) {
      return res.status(400).json({ success: false, message: "User not authenticated" });
    }
    await joinPodService(podId, userId);
    res.status(200).json({ success: true, message: "Joined pod successfully" });
  } catch (error) {
    console.error("joinPod error:", error);
    res.status(500).json({
      success: false,
      message: "Error joining pod",
    });
  }
};

