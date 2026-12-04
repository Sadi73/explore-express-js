const express = require("express");
const { users } = require("./users");
const AppError = require("../../utils/AppError");
const sendSuccess = require("../../utils/response");
const { signToken } = require("../../utils/jwt");
const requireAuth = require("../../middlewares/auth.middleware");
const { AUTH_COOKIE, baseCookieOptions, authCookieOptions } = require("../../utils/authCookie");

const router = express.Router();


router.post("/login", (req, res, next) => {
    const { email } = req.body || {};

    if (typeof email !== "string" || !email.trim()) {
        return next(new AppError("Email is required", 400));
    }

    const user = users.find((u) => u.email === email.trim().toLowerCase());

    if (!user) {
        return next(new AppError("User not found", 404));
    }

    // Put every user field except the password in the token. "sub" (subject)
    // is the standard JWT claim for the user id. The token is signed, so
    // changing it in the browser makes verification fail.
    const { password, id, ...userInfo } = user;
    const token = signToken({ sub: id, ...userInfo });

    res.cookie(AUTH_COOKIE, token, authCookieOptions);

    return sendSuccess(res, { id, ...userInfo }, "Login successful");
});

// Returns the currently logged in user, based on the cookie
router.get("/me", requireAuth, (req, res) => {
    return sendSuccess(res, req.user, "Current user");
});

router.post("/logout", (req, res) => {
    res.clearCookie(AUTH_COOKIE, baseCookieOptions);
    return sendSuccess(res, null, "Logged out");
});


module.exports = router;
