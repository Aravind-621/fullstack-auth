import "dotenv/config";

export const ACCESS_TOKEN_COOKIE = "accessToken";

const isProduction =
    process.env.NODE_ENV === "production";

const cookieMaxAge = Number(
    process.env.COOKIE_MAX_AGE || 900000
);

if (
    !Number.isSafeInteger(cookieMaxAge) ||
    cookieMaxAge <= 0
) {
    throw new Error("Invalid COOKIE_MAX_AGE");
}

// Common cookie settings
const baseCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
};

// Login cookie settings
export const accessTokenCookieOptions = {
    ...baseCookieOptions,
    maxAge: cookieMaxAge,
};

// Logout cookie settings
export const clearAccessTokenCookieOptions = {
    ...baseCookieOptions,
};