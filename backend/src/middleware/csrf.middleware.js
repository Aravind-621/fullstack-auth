import "dotenv/config";

import AppError from "../utils/AppError.js";

const trustedOrigin = new URL(
    process.env.FRONTEND_URL
).origin;

export const verifyOrigin = (req, res, next) => {

    const origin = req.get("Origin");

    const referer = req.get("Referer");

    const fetchSite = req.get("Sec-Fetch-Site");

    // Reject cross-site browser requests
    if (fetchSite === "cross-site") {

        return next(
            new AppError(
                "Cross-site request denied",
                403
            )
        );
    }

    // Validate Origin header
    if (origin) {

        if (origin !== trustedOrigin) {

            return next(
                new AppError(
                    "Untrusted request origin",
                    403
                )
            );
        }

        return next();
    }

    // Fallback to Referer header
    if (referer) {

        try {

            if (new URL(referer).origin === trustedOrigin) {
                return next();
            }

        } catch {

            // Invalid Referer
        }

        return next(
            new AppError(
                "Untrusted request origin",
                403
            )
        );
    }

    // Permit headerless requests only during local development
    // This allows testing through Postman.
    if (
        process.env.NODE_ENV === "development" &&
        !fetchSite
    ) {
        return next();
    }

    return next(
        new AppError(
            "Request origin could not be verified",
            403
        )
    );
};