import { Request, Response } from "express";
import { getPodMembersService } from "../../services/pods/getPodMembers.service.js";

export const getPodMembers = async (req: Request, res: Response) => {
  try {
    const podId = req.pod.uuid;
    const members = await getPodMembersService(podId);
    res.status(200).json({ success: true, members });
  } catch (error) {
    console.error("getPodMembers error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching pod members",
    });
  }
};