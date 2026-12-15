import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import healthRoutes from "./routes/health.routes.js";
import { notFound,errorHandler } from "./middleware/error.middleware.js";
import authRoutes from "./routes/auth.routes.js"
import userRoutes from "./routes/user.routes.js"

const app=express();

//CORS middleware
app.use(
    cors({
        origin:process.env.FRONTEND_URL,
        credentials:true,
    })
);

//Parse incoming JSON
app.use(express.json({limit:"10kb"}));

//Parse incoming cookies
app.use(cookieParser());

//Root Endpoint
app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Welcome to Full-Stack Auth API",
    })
});

// Health-check routes
app.use("/api/health", healthRoutes);

// Authentication routes
app.use("/api/auth", authRoutes);

// Protected user routes
app.use("/api/users", userRoutes);

// Handle unknown routes
app.use(notFound);
// Centralized error handling
app.use(errorHandler);

export default app;
