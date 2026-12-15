import express from "express";

import {
  register,
  login,
  refresh,
  logout,
  getMe,
} from "../controller/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);

// Refresh and logout use the refresh-token cookie
router.post("/refresh", refresh);
router.get("/logout", logout);

// Protected route — requires a valid access token
router.get("/me", protect, getMe);

export default router;