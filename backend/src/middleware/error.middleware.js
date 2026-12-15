import AppError from "../utils/AppError.js";

// Handle unknown routes
export const notFound = (req, res, next) => {

    next(
        new AppError(
            `Route not found: ${req.originalUrl}`,
            404
        )
    );
};

// Centralized error handler
export const errorHandler = (err, req, res, next) => {

    // If response already started
    if (res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode || err.status || 500;

    let message = err.message || "Internal Server Error";

    // Prisma unique constraint error
    if (err.code === "P2002") {
        statusCode = 409;
        message = "Email already registered";
    }

    // Invalid JSON request body
    if (err.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Invalid JSON request body";
    }

    // Log unexpected server errors
    if (statusCode >= 500) {
        console.error(err);
        message = "Internal Server Error";
    }

    const response = {
        success: false,
        message: message,
    };

    // Include validation errors when available
    if (err.errors && statusCode === 400) {
        response.errors = err.errors;
    }

    res.status(statusCode).json(response);
};