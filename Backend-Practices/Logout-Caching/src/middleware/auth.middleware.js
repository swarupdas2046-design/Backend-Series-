import jwt from "jsonwebtoken";

import User from "../models/user.model.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";
import cacheInstance from "../config/cashe.js";

// Verify the access token before allowing access to protected routes
export const protect = asyncHandler(async (req, res, next) => {
  // const authHeader = req.headers.authorization;

  // // Check whether the Authorization header exists
  // if (!authHeader || !authHeader.startsWith("Bearer ")) {
  //   throw new AppError("Please login to access this resource", 401);
  // }

  // Extract the token from "Bearer YOUR_TOKEN"
  const accessToken = req.cookies.accessToken

  const isBlacklisted = await cacheInstance.get(accessToken);

  if (isBlacklisted) {
    throw new AppError("Token has been blacklisted. Please login again.", 401);
  }

  let decoded;

  try {
    decoded = jwt.verify(
      accessToken,
      process.env.ACCESS_TOKEN_SECRET
    );
  } catch {
    throw new AppError("Invalid or expired access token", 401);
  }

  // Find the user whose ID is stored in the token
  const user = await User.findById(decoded.sub);

  if (!user) {
    throw new AppError("User no longer exists", 401);
  }

  // Make the logged-in user's details available to the controller
  req.user = user;

  next();
});