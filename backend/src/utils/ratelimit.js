import ratelimit from "express-rate-limit";

export const loginLimiter=ratelimit({
    windowMs: 15 * 60 * 1000,

    limit: 10,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many login attempts. Try again later.",
    },
});

// Profile update rate limiter
export const profileLimiter = ratelimit({

    windowMs: 15 * 60 * 1000,

    limit: 20,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many profile updates. Try again later.",
    },
});

// Change password rate limiter
export const changePasswordLimiter = ratelimit({

    windowMs: 15 * 60 * 1000,

    limit: 10,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many password change attempts. Try again later.",
    },
});

// Forgot password rate limiter
export const forgotPasswordLimiter = ratelimit({

    windowMs: 15 * 60 * 1000,

    limit: 5,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many password reset requests. Try again later.",
    },
});


// Reset password rate limiter
export const resetPasswordLimiter = ratelimit({

    windowMs: 15 * 60 * 1000,

    limit: 10,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    message: {
        success: false,
        message: "Too many password reset attempts. Try again later.",
    },
});