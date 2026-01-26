import { Request, Response } from "express";
import { deletePodService } from "../../services/pods/deletePod.service.js";

export const deletePodId = async (req: Request, res: Response) => {
    try {
        const podId = req.pod.uuid;
        await deletePodService(podId);
        res.status(200).json({
            success: true,
            message: `Pod with ID ${podId} deleted successfully`,
        });
    } catch (error) {
        console.error("deletePodId error:", error);
        res.status(500).json({
            success: false,
            message: "Error deleting pod",
        });
    }
};