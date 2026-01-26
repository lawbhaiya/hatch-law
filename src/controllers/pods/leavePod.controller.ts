import { Request, Response } from "express";
import { leavePodService } from "../../services/pods/leavePod.service.js";

export const leavePod = async (req: Request, res: Response) => {
    try {
        const podId = req.pod.uuid;
        const userId = req.user?.sub;
        if (!userId) {
            return res.status(400).json({ success: false, message: "User not authenticated" });
        }
        await leavePodService(podId, userId);
        res.status(200).json({ success: true, message: "Successfully left pod" });
    } catch (error) {
        console.error("leavingPodError error:", error);
        res.status(500).json({
            success: false,
            message: "Error leaving a pod",
        });
    }
};