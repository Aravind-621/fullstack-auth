import "dotenv/config";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

const JWT_EXPIRES_IN =
    process.env.JWT_EXPIRES_IN || "15m";

const JWT_ISSUER =
    process.env.JWT_ISSUER || "fullstack-auth-api";

const JWT_AUDIENCE =
    process.env.JWT_AUDIENCE || "fullstack-auth-client";

if (
    !JWT_SECRET ||
    JWT_SECRET.length < 64 ||
    JWT_SECRET === "PASTE_YOUR_GENERATED_SECRET_HERE"
) {
    throw new Error("A strong JWT_SECRET is required");
}

// Generate access token
export const generateAccessToken = (userId,tokenVersion) => {
    return jwt.sign(
        {
            sub: String(userId),
            tokenVersion,
        },

        JWT_SECRET,

        {
            algorithm: "HS256",
            expiresIn: JWT_EXPIRES_IN,
            issuer: JWT_ISSUER,
            audience: JWT_AUDIENCE,
        }
    );
};

// Verify access token
export const verifyAccessToken = (token) => {

    return jwt.verify(

        token,

        JWT_SECRET,

        {
            algorithms: ["HS256"],
            issuer: JWT_ISSUER,
            audience: JWT_AUDIENCE,
        }
    );
};