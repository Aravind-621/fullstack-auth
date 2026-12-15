import { Router } from "express";
import { loginLimiter,changePasswordLimiter,resetPasswordLimiter,forgotPasswordLimiter, } from "../utils/ratelimit.js";
import {
    signup,
    login,
    getMe,
    logout,
    changePassword,
    forgotPassword,
    resetPassword,
} from "../controllers/auth.controller.js";

import {
    validate
} from "../middleware/validate.middleware.js";

import {
    authenticate
} from "../middleware/auth.middleware.js";

import {
    verifyOrigin
} from "../middleware/csrf.middleware.js";

import {
    signupSchema,
    loginSchema,
    changePasswordSchema,
    forgotPasswordSchema,
    resetPasswordSchema
} from "../validations/auth.schema.js";

const router = Router();

// SIGNUP
router.post(
    "/signup",
    verifyOrigin,
    validate(signupSchema),
    signup
);

// LOGIN
router.post(
    "/login",
    verifyOrigin,
    loginLimiter,
    validate(loginSchema),
    login
);

// CURRENT USER
router.get(
    "/me",
    authenticate,
    getMe
);

// LOGOUT
router.post(
    "/logout",
    verifyOrigin,
    logout
);

// CHANGE PASSWORD
router.patch(
    "/change-password",
    authenticate,
    verifyOrigin,
    changePasswordLimiter,
    validate(changePasswordSchema),
    changePassword
);

// FORGOT PASSWORD
router.post(
    "/forgot-password",
    verifyOrigin,
    forgotPasswordLimiter,
    validate(forgotPasswordSchema),
    forgotPassword
);


// RESET PASSWORD
router.post(
    "/reset-password",
    verifyOrigin,
    resetPasswordLimiter,
    validate(resetPasswordSchema),
    resetPassword
);

export default router;