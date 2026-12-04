const AUTH_COOKIE = "token";

// clearCookie must use the same options (except maxAge) for the browser to remove it
const baseCookieOptions = {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production", // HTTPS only in production
    path: "/",
};

const authCookieOptions = {
    ...baseCookieOptions,
    maxAge: 24 * 60 * 60 * 1000, // 1 day, matches JWT_EXPIRES_IN
};

module.exports = { AUTH_COOKIE, baseCookieOptions, authCookieOptions };
