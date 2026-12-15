import prisma from "../config/prisma.js";

import AppError from "../utils/AppError.js";

import {
    verifyAccessToken
} from "../utils/jwt.js";

import {
    ACCESS_TOKEN_COOKIE
} from "../utils/cookie.js";

export const authenticate = async (req, res, next) => {

    try {

        // Read JWT from cookie
        const token =
            req.cookies?.[ACCESS_TOKEN_COOKIE];

        if (!token) {
            throw new AppError(
                "Authentication required. Please login.",
                401
            );
        }

        // Verify JWT
        let decoded;

        try {

            decoded = verifyAccessToken(token);

        } catch (error) {

            if (error.name === "TokenExpiredError") {
                throw new AppError(
                    "Access token expired. Please login again.",
                    401
                );
            }

            if (
                error.name === "JsonWebTokenError" ||
                error.name === "NotBeforeError"
            ) {
                throw new AppError(
                    "Invalid access token",
                    401
                );
            }

            throw error;
        }

        // Validate JWT payload
        if (
            typeof decoded !== "object" ||
            decoded === null ||
            typeof decoded.sub !== "string" ||
            !/^[1-9]\d*$/.test(decoded.sub) ||
            !Number.isSafeInteger(decoded.tokenVersion) ||
            decoded.tokenVersion < 0
        ) {
            throw new AppError(
                "Invalid token payload. Please login again.",
                401
            );
        }

        const userId = Number(decoded.sub);

        if (
            !Number.isSafeInteger(userId) ||
            userId > 2147483647
        ) {
            throw new AppError(
                "Invalid token payload",
                401
            );
        }

        // Retrieve current user
        const user = await prisma.user.findUnique({

            where: {
                id: userId,
            },

            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                tokenVersion: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        if (!user) {
            throw new AppError(
                "User account no longer exists",
                401
            );
        }

        // Check token version
        if (decoded.tokenVersion !== user.tokenVersion) {

            throw new AppError(
                "Session expired. Please login again.",
                401
            );
        }

        // Remove internal tokenVersion from public user data
        const { tokenVersion, ...safeUser } = user;

        req.user = safeUser;

        // Store internal authentication information separately
        req.auth = {
            tokenVersion,
        };

        next();

    } catch (error) {

        next(error);
    }
};