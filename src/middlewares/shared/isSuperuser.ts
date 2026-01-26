import {Request, Response, NextFunction} from "express";
import {prisma} from "../../lib/prisma.js";

// Middleware to check if the user is a superuser

export const isSuperUser = async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.sub;

    if (!userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }

    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if (user && user.role === "superuser") {
        return next();
    } else {
        return res.status(403).json({
            success: false,
            message: "Access denied. Superuser privileges required.",
        });
    }
};
