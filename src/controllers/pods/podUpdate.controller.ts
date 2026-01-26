import { Request, Response } from "express";
import { updatePodService } from "../../services/pods/podUpdate.service.js";

export const updatePodId = async (req: Request, res: Response) => {
    try {
        const podId = req.pod.uuid;
        await updatePodService(podId, req.body);
        res.status(200).json({
            success: true,
            message: `Pod with ID ${podId} updated successfully`,
        });
    } catch (error) {
        console.error("updatePodId error:", error);
        res.status(500).json({
            success: false,
            message: "Error updating pod",
        });
    }
};