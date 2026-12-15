import bcrypt from "bcrypt";
import {
    generateResetToken,
    hashResetToken,
    getResetTokenExpiry,
} from "../utils/resetToken.js";

import {
    sendPasswordResetEmail
} from "./email.service.js";
import { randomBytes } from "node:crypto";
import prisma from "../config/prisma.js";
import AppError from "../utils/AppError.js";
import { generateAccessToken } from "../utils/jwt.js";


// Safe user fields
const userSelect = {
    id: true,
    name: true,
    email: true,
    role: true,
    createdAt: true,
};

// Dummy hash for nonexistent users
const dummyPasswordHash = await bcrypt.hash(
    randomBytes(32).toString("hex"),
    12
);

// ==============================
// SIGNUP SERVICE
// ==============================

export const signupService = async (userData) => {

    const { name, email, password } = userData;

    const existingUser = await prisma.user.findUnique({
        where: {
            email,
        },
        select: {
            id: true,
        },
    });

    if (existingUser) {
        throw new AppError(
            "Email already registered",
            409
        );
    }

    const hashedPassword = await bcrypt.hash(
        password,
        12
    );

    const newUser = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
        },
        select: userSelect,
    });

    return newUser;
};

// ==============================
// LOGIN SERVICE
// ==============================

export const loginService = async (data) => {

    const { email, password } = data;

    // Find user by email
    const user = await prisma.user.findUnique({

        where: {
            email,
        },
    });

    // Check whether user exists
    if (!user) {
        throw new AppError(
            "Invalid email or password",
            401
        );
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw new AppError(
            "Invalid email or password",
            401
        );
    }

    // Generate JWT with token version
    const accessToken = generateAccessToken(
        user.id,
        user.tokenVersion
    );

    // Return only safe user information
    const safeUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };

    return {
        user: safeUser,
        accessToken,
    };
};

// ==============================
// CHANGE PASSWORD
// ==============================

export const changePasswordService = async (
    userId,
    data,
    tokenVersion
) => {

    const {
        currentPassword,
        newPassword,
    } = data;

    // Step 1: Retrieve current user
    const user = await prisma.user.findUnique({

        where: {
            id: userId,
        },

        select: {
            id: true,
            password: true,
            tokenVersion: true,
        },
    });

    if (!user) {
        throw new AppError(
            "User not found",
            404
        );
    }

    // Step 2: Verify session version
    if (user.tokenVersion !== tokenVersion) {
        throw new AppError(
            "Session expired. Please login again.",
            401
        );
    }

    // Step 3: Verify current password
    const isPasswordValid = await bcrypt.compare(
        currentPassword,
        user.password
    );

    if (!isPasswordValid) {
        throw new AppError(
            "Current password is incorrect",
            400
        );
    }

    // Step 4: Prevent password reuse
    const isSamePassword = await bcrypt.compare(
        newPassword,
        user.password
    );

    if (isSamePassword) {
        throw new AppError(
            "New password must differ from current password",
            400
        );
    }

    // Step 5: Hash new password
    const hashedPassword = await bcrypt.hash(
        newPassword,
        12
    );

    // Step 6: Update password and revoke old tokens
    const result = await prisma.user.updateMany({

        where: {
            id: userId,
            tokenVersion: user.tokenVersion,
        },

        data: {

            password: hashedPassword,

            passwordResetToken: null,

            passwordResetExpires: null,

            tokenVersion: {
                increment: 1,
            },
        },
    });

    // Step 7: Check whether update succeeded
    if (result.count !== 1) {

        throw new AppError(
            "Account credentials changed. Please login again.",
            409
        );
    }
};

// ==============================
// FORGOT PASSWORD
// ==============================

export const forgotPasswordService = async (data) => {

    const { email } = data;


    // Step 1: Find user by email
    const user = await prisma.user.findUnique({

        where: {
            email,
        },

        select: {
            id: true,
            email: true,
            tokenVersion: true,
        },
    });


    // Step 2: Prevent account enumeration
    if (!user) {
        return;
    }


    // Step 3: Generate original reset token
    const resetToken = generateResetToken();


    // Step 4: Hash reset token
    const hashedToken = hashResetToken(
        resetToken
    );


    // Step 5: Generate expiration date
    const expiresAt = getResetTokenExpiry();


    // Step 6: Store token hash and expiration
    const result = await prisma.user.updateMany({

        where: {
            id: user.id,
            email: user.email,
            tokenVersion: user.tokenVersion,
        },

        data: {
            passwordResetToken: hashedToken,

            passwordResetExpires: expiresAt,
        },
    });


    if (result.count !== 1) {
        return;
    }


    // Step 7: Send original token through email
    try {

        await sendPasswordResetEmail(
            user.email,
            resetToken
        );

    } catch (error) {

        // Step 8: Remove token if email sending fails
        await prisma.user.updateMany({

            where: {
                id: user.id,

                passwordResetToken: hashedToken,
            },

            data: {
                passwordResetToken: null,

                passwordResetExpires: null,
            },
        });


        // Do not expose SMTP details to the client
        console.error(
            "Password reset email delivery failed:",
            error.code || error.name
        );
    }
};

// ==============================
// RESET PASSWORD
// ==============================

export const resetPasswordService = async (data) => {

    const {
        token,
        newPassword,
    } = data;


    // Step 1: Hash submitted token
    const hashedToken = hashResetToken(token);


    // Step 2: Find valid and unexpired token
    const user = await prisma.user.findFirst({

        where: {
            passwordResetToken: hashedToken,

            passwordResetExpires: {
                gt: new Date(),
            },
        },

        select: {
            id: true,
            password: true,
            tokenVersion: true,
        },
    });


    // Step 3: Reject invalid or expired token
    if (!user) {

        throw new AppError(
            "Invalid or expired password reset token",
            400
        );
    }


    // Step 4: Prevent reuse of current password
    const isSamePassword = await bcrypt.compare(
        newPassword,
        user.password
    );

    if (isSamePassword) {

        throw new AppError(
            "New password must differ from current password",
            400
        );
    }


    // Step 5: Hash new password
    const hashedPassword = await bcrypt.hash(
        newPassword,
        12
    );


    // Step 6: Update password and consume token
    const result = await prisma.user.updateMany({

        where: {
            id: user.id,

            passwordResetToken: hashedToken,

            passwordResetExpires: {
                gt: new Date(),
            },

            tokenVersion: user.tokenVersion,
        },

        data: {
            password: hashedPassword,

            passwordResetToken: null,

            passwordResetExpires: null,

            tokenVersion: {
                increment: 1,
            },
        },
    });


    // Step 7: Check atomic update result
    if (result.count !== 1) {

        throw new AppError(
            "Invalid or expired password reset token",
            400
        );
    }
};