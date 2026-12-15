import {
    signupService,
    loginService,
    changePasswordService,
    forgotPasswordService,
    resetPasswordService,
} from "../services/auth.service.js";

import {
    ACCESS_TOKEN_COOKIE,
    accessTokenCookieOptions,
    clearAccessTokenCookieOptions,
} from "../utils/cookie.js";

// ==============================
// SIGNUP
// ==============================

export const signup = async (req, res, next) => {

    try {

        const user = await signupService(
            req.validatedBody
        );

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user,
        });

    } catch (error) {

        next(error);
    }
};

// ==============================
// LOGIN
// ==============================

export const login = async (req, res, next) => {

    try {

        const { user, accessToken } =
            await loginService(req.validatedBody);

        res.cookie(
            ACCESS_TOKEN_COOKIE,
            accessToken,
            accessTokenCookieOptions
        );

        res.set("Cache-Control", "no-store");

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: user,
        });

    } catch (error) {

        next(error);
    }
};

// ==============================
// GET CURRENT USER
// ==============================

export const getMe = (req, res) => {

    res.set("Cache-Control", "no-store");

    res.status(200).json({
        success: true,
        message: "Authenticated user retrieved successfully",
        data: req.user,
    });
};

// ==============================
// LOGOUT
// ==============================

export const logout = (req, res) => {

    res.clearCookie(
        ACCESS_TOKEN_COOKIE,
        clearAccessTokenCookieOptions
    );

    res.set("Cache-Control", "no-store");

    res.status(200).json({
        success: true,
        message: "Logout successful",
    });
};

// ==============================
// CHANGE PASSWORD
// ==============================

export const changePassword = async (req, res, next) => {

    try {

        await changePasswordService(
            req.user.id,
            req.validatedBody,
            req.auth.tokenVersion
        );

        // Remove current authentication cookie
        res.clearCookie(
            ACCESS_TOKEN_COOKIE,
            clearAccessTokenCookieOptions
        );

        res.set("Cache-Control", "no-store");

        res.status(200).json({
            success: true,
            message: "Password changed successfully. Please login again.",
        });

    } catch (error) {

        next(error);
    }
};

// ==============================
// FORGOT PASSWORD
// ==============================

export const forgotPassword = async (
    req,
    res,
    next
) => {

    try {

        await forgotPasswordService(
            req.validatedBody
        );

        res.set("Cache-Control", "no-store");

        res.status(200).json({

            success: true,

            message:
                "If an account exists with this email, a password reset link will be sent.",
        });

    } catch (error) {

        next(error);
    }
};

// ==============================
// RESET PASSWORD
// ==============================

export const resetPassword = async (
    req,
    res,
    next
) => {

    try {

        await resetPasswordService(
            req.validatedBody
        );

        // Clear any existing authentication cookie
        res.clearCookie(
            ACCESS_TOKEN_COOKIE,
            clearAccessTokenCookieOptions
        );

        res.set("Cache-Control", "no-store");

        res.status(200).json({

            success: true,

            message:
                "Password reset successfully. Please login with your new password.",
        });

    } catch (error) {

        next(error);
    }
};