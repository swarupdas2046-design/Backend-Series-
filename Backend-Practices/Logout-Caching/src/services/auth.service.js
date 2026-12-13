import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import AppError from "../utils/AppError.js";

import {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
} from "../utils/token.js";
import cacheInstance from "../config/cashe.js";

// Return only safe user information
const getSafeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

// Generate tokens and save the hashed refresh token
const createSession = async (user) => {
  const accessToken = generateAccessToken(user._id);

  const refreshToken = generateRefreshToken(user._id);

  // Store only the hash of the refresh token
  user.refreshTokenHash = hashToken(refreshToken);

  await user.save();

  return {
    user: getSafeUser(user),
    accessToken,
    refreshToken,
  };
};

// REGISTER
export const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new AppError("Please provide all required fields", 400);
  }

  if (password.length < 8) {
    throw new AppError("Password must be at least 8 characters", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Check whether the email is already registered
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    throw new AppError("Email is already registered", 409);
  }

  // Password gets hashed automatically by the User model
  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
  });

  return createSession(user);
};

// LOGIN
export const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError("Email and password are required", 400);
  }

  // Explicitly select password because it is hidden by default
  const user = await User.findOne({
    email: email.trim().toLowerCase(),
  }).select("+password");

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // Compare entered password with the bcrypt hash
  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new AppError("Invalid email or password", 401);
  }

  return createSession(user);
};

// REFRESH ACCESS TOKEN
export const refreshUserSession = async (refreshToken) => {
  if (!refreshToken) {
    throw new AppError("Refresh token is missing", 401);
  }

  let decoded;

  try {
    // Verify the refresh token using its separate secret
    decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );
  } catch {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  // Find the user and explicitly select the stored token hash
  const user = await User.findById(decoded.sub).select("+refreshTokenHash");

  if (!user || !user.refreshTokenHash) {
    throw new AppError("Session is no longer valid", 401);
  }

  // Ensure this is the user's latest refresh token
  if (hashToken(refreshToken) !== user.refreshTokenHash) {
    throw new AppError("Refresh token is no longer valid", 401);
  }

  // Rotate the refresh token and issue a new access token
  return createSession(user);
};

// LOGOUT
export const logoutUser = async (refreshToken,accessToken) => {
  if (!refreshToken || !accessToken) return;


  await cacheInstance.set(refreshToken,"blacKlisted", "EX", 7 * 24 * 60 * 60); // Set expiration to 7 days
  await cacheInstance.set(accessToken,"blacKlisted", "EX", 15 * 60); // Set expiration to 15 minutes

  return;
  

  // let decoded;

  // try {
  //   decoded = jwt.verify(
  //     refreshToken,
  //     process.env.REFRESH_TOKEN_SECRET
  //   );
  // } catch {
  //   // An expired or invalid token cannot represent an active session
  //   return;
  // }

  // const user = await User.findById(decoded.sub).select("+refreshTokenHash");

  // // Invalidate the session only when this is the current refresh token
  // if (user && user.refreshTokenHash === hashToken(refreshToken)) {
  //   user.refreshTokenHash = null;
  //   await user.save();
  // }
};