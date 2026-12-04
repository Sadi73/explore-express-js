const jwt = require("jsonwebtoken");

const getSecret = () => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is not set. Add it to your .env file.");
    }
    return secret;
};

const signToken = (payload) =>
    jwt.sign(payload, getSecret(), { expiresIn: process.env.JWT_EXPIRES_IN || "1d" });

// Throws if the token is invalid, tampered with or expired
const verifyToken = (token) => jwt.verify(token, getSecret());

module.exports = { signToken, verifyToken };
