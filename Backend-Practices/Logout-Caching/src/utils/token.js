import jwt from "jsonwebtoken";
import crypto from "node:crypto";

// Generate a short-lived access token
export const generateAccessToken = (userId) => {
  return jwt.sign(
    { sub: userId },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
    }
  );
};

// Generate a longer-lived refresh token
export const generateRefreshToken = (userId) => {
  return jwt.sign(
    { sub: userId },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || "7d",
    }
  );
};

// Hash the refresh token before storing it in MongoDB
export const hashToken = (token) => {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
};