import {
  registerUser,
  loginUser,
  refreshUserSession,
  logoutUser,
} from "../services/auth.service.js";

import asyncHandler from "../utils/asyncHandler.js";

// Common cookie settings for refresh tokens
const cookieOptions = () => ({
  httpOnly: true, // JavaScript cannot read this cookie
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.COOKIE_SAME_SITE || "lax",
  path: "/api/auth",
});

// Set refresh token inside an HttpOnly cookie
const setRefreshCookie = (res, refreshToken,accessToken) => {
  res.cookie("refreshToken", refreshToken, {
    ...cookieOptions(),
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.cookie("accessToken",accessToken,{
    ...cookieOptions(),
    maxAge: 15 * 60 * 1000, // 15 minutes
  })
};

// REGISTER CONTROLLER
export const register = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } =
    await registerUser(req.body);

  setRefreshCookie(res, refreshToken,accessToken);

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    user,
  });
});

// LOGIN CONTROLLER
export const login = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } =
    await loginUser(req.body);

  setRefreshCookie(res, refreshToken,accessToken);

  res.status(200).json({
    success: true,
    message: "Login successful",
    user,
  });
});

// REFRESH TOKEN CONTROLLER
export const refresh = asyncHandler(async (req, res) => {
  // Browser sends the HttpOnly cookie automatically
  const oldRefreshToken = req.cookies?.refreshToken;

  const { user, accessToken, refreshToken } =
    await refreshUserSession(oldRefreshToken);

  // Replace the old cookie with the newly generated token
  setRefreshCookie(res, refreshToken, accessToken);

  res.status(200).json({
    success: true,
    message: "Token refreshed successfully",
    user,

  });
});

// LOGOUT CONTROLLER
export const logout = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies?.refreshToken;
  const accessToken = req.cookies?.accessToken;

  await logoutUser(refreshToken, accessToken);

  // Remove the refresh-token cookie from the browser
  res.clearCookie("refreshToken", cookieOptions());
  res.clearCookie("accessToken", cookieOptions());

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

// GET LOGGED-IN USER
export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
    },
  });
});