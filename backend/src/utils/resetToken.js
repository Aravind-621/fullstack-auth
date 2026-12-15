import crypto from "node:crypto";


// Generate a secure random reset token
export const generateResetToken = () => {

    return crypto
        .randomBytes(32)
        .toString("hex");
};


// Hash the reset token using SHA-256
export const hashResetToken = (token) => {

    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};


// Generate expiration date
export const getResetTokenExpiry = () => {

    const minutes = Number(
        process.env.PASSWORD_RESET_EXPIRES_MINUTES || 15
    );

    if (
        !Number.isInteger(minutes) ||
        minutes < 1 ||
        minutes > 60
    ) {
        throw new Error(
            "Invalid password reset expiration configuration"
        );
    }

    return new Date(
        Date.now() + minutes * 60 * 1000
    );
};