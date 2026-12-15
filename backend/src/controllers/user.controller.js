import {
    getProfileService,
    updateProfileService,
    getAllUsersService,
    getUserByIdService,
} from "../services/user.service.js";

import AppError from "../utils/AppError.js";

// ==============================
// GET PROFILE
// ==============================

export const getProfile = async (req, res, next) => {

    try {

        const user = await getProfileService(
            req.user.id
        );

        res.set("Cache-Control", "no-store");

        res.status(200).json({
            success: true,
            message: "Profile retrieved successfully",
            data: user,
        });

    } catch (error) {

        next(error);
    }
};

// ==============================
// UPDATE PROFILE
// ==============================

export const updateProfile = async (req, res, next) => {

    try {

        const updatedUser = await updateProfileService(
            req.user.id,
            req.validatedBody
        );

        res.set("Cache-Control", "no-store");

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updatedUser,
        });

    } catch (error) {

        next(error);
    }
};

// ==============================
// USER DASHBOARD
// ==============================

export const getDashboard = (req, res) => {

    res.set("Cache-Control", "no-store");

    res.status(200).json({
        success: true,
        message: `Welcome ${req.user.name} to your dashboard`,
        data: {
            id: req.user.id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role,
        },
    });
};

// ==============================
// GET ALL USERS - ADMIN
// ==============================

export const getAllUsers = async (req, res, next) => {

    try {

        const page = Number(req.query.page ?? 1);

        const limit = Number(req.query.limit ?? 10);

        if (
            !Number.isSafeInteger(page) ||
            page < 1 ||
            page > 1000000 ||
            !Number.isSafeInteger(limit) ||
            limit < 1 ||
            limit > 100
        ) {
            throw new AppError(
                "Invalid pagination parameters",
                400
            );
        }

        const result = await getAllUsersService(
            page,
            limit
        );

        res.set("Cache-Control", "no-store");

        res.status(200).json({
            success: true,
            message: "Users retrieved successfully",
            data: result.users,
            pagination: result.pagination,
        });

    } catch (error) {

        next(error);
    }
};

// ==============================
// GET USER BY ID - ADMIN
// ==============================

export const getUserById = async (req, res, next) => {

    try {

        const id = Number(req.params.id);

        if (
            !/^[1-9]\d*$/.test(req.params.id) ||
            !Number.isSafeInteger(id) ||
            id > 2147483647
        ) {
            throw new AppError(
                "Invalid user ID",
                400
            );
        }

        const user = await getUserByIdService(id);

        res.set("Cache-Control", "no-store");

        res.status(200).json({
            success: true,
            message: "User retrieved successfully",
            data: user,
        });

    } catch (error) {

        next(error);
    }
};