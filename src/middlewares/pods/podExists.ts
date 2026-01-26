import { Request, Response, NextFunction } from "express";
import {prisma} from "../../lib/prisma.js";


export const validatepodId = async (req: Request, res: Response, next: NextFunction) => {
    const { podId } = req.params;
    if (!podId || typeof podId !== "string" || podId.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Invalid podId parameter",
        });
    }
    try {
        const pod = await prisma.pod.findUnique({
            where: { uuid: podId },
            include: {
                members: true,
            },
        });
        if (!pod) {
            return res.status(404).json({
                success: false,
                message: "Pod not found",
            });
        }
        req.pod = pod;
        next();
    } catch (error) {
        console.error("Error checking pod existence:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};