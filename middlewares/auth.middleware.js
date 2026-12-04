const AppError = require("../utils/AppError");
const { verifyToken } = require("../utils/jwt");
const { users } = require("../routes/v2/users");
const { AUTH_COOKIE } = require("../utils/authCookie");

// Reads the JWT from the httpOnly cookie, verifies it and attaches the user to req.user
const requireAuth = (req, res, next) => {
    const token = req.cookies?.[AUTH_COOKIE];
    if (!token) {
        return next(new AppError("Not authenticated", 401));
    }

    let payload;
    try {
        payload = verifyToken(token);
    } catch {
        return next(new AppError("Invalid or expired session", 401));
    }

    const user = users.find((u) => u.id === payload.sub);
    if (!user) {
        return next(new AppError("User no longer exists", 401));
    }

    req.user = user;
    next();
};

module.exports = requireAuth;
