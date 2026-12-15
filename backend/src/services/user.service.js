import prisma from "../config/prisma.js";

import AppError from "../utils/AppError.js";

// Safe user fields
const userSelect = {
    id: true,
    name: true,
    email: true,
    role: true,
    createdAt: true,
    updatedAt: true,
};

// ==============================
// GET PROFILE
// ==============================

export const getProfileService = async (userId) => {

    const user = await prisma.user.findUnique({

        where: {
            id: userId,
        },

        select: userSelect,
    });

    if (!user) {
        throw new AppError(
            "User not found",
            404
        );
    }

    return user;
};

// ==============================
// UPDATE PROFILE
// ==============================

export const updateProfileService = async (
    userId,
    data
) => {

    const updateData = {};

    // Update name only when provided
    if (data.name !== undefined) {
        updateData.name = data.name;
    }

    // Update email only when provided
    if (data.email !== undefined) {

        updateData.email = data.email;

        updateData.passwordResetToken = null;

        updateData.passwordResetExpires = null;
    }

    // Additional defensive check
    if (Object.keys(updateData).length === 0) {
        throw new AppError(
            "Provide at least one field to update",
            400
        );
    }

    try {

        const updatedUser = await prisma.user.update({

            where: {
                id: userId,
            },

            data: updateData,

            select: userSelect,
        });

        return updatedUser;

    } catch (error) {

        // Unique constraint violation
        if (error.code === "P2002") {
            throw new AppError(
                "Email is already registered",
                409
            );
        }

        // Record not found
        if (error.code === "P2025") {
            throw new AppError(
                "User not found",
                404
            );
        }

        throw error;
    }
};

// ==============================
// GET ALL USERS - ADMIN
// ==============================

export const getAllUsersService = async (
    page = 1,
    limit = 10
) => {

    const skip = (page - 1) * limit;

    const [users, totalUsers] =
        await prisma.$transaction([

            prisma.user.findMany({
                skip,
                take: limit,
                select: userSelect,
                orderBy: {
                    id: "desc",
                },
            }),

            prisma.user.count(),
        ]);

    return {
        users,
        pagination: {
            page,
            limit,
            totalUsers,
            totalPages: Math.ceil(totalUsers / limit),
        },
    };
};

// ==============================
// GET USER BY ID - ADMIN
// ==============================

export const getUserByIdService = async (userId) => {

    const user = await prisma.user.findUnique({

        where: {
            id: userId,
        },

        select: userSelect,
    });

    if (!user) {
        throw new AppError(
            "User not found",
            404
        );
    }

    return user;
};