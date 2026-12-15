import { Router } from "express";

import prisma from "../config/prisma.js";

const router = Router();

// Check server status
router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authentication API is running",
    });
});

// Check database status
router.get("/db", async (req, res, next) => {
    try {
        const userCount = await prisma.user.count();

        res.status(200).json({
            success: true,
            message: "Database connected successfully",
            totalUsers: userCount,
        });
    } catch (error) {
        next(error);
    }
});

export default router;

