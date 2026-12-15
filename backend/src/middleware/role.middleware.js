import AppError from "../utils/AppError.js";

export const authorize = (...allowedRoles) => {

    return (req, res, next) => {

        // Step 1: Check authenticated user
        if (!req.user) {
            return next(
                new AppError(
                    "Authentication required",
                    401
                )
            );
        }

        // Step 2: Check user role
        if (!allowedRoles.includes(req.user.role)) {
            return next(
                new AppError(
                    "Access denied. Insufficient permissions.",
                    403
                )
            );
        }

        // Step 3: Allow access
        next();
    };
};