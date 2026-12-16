import { Router } from "express";
import {
  loginController,
  registerController,
} from "../controllers/auth.controller.js";
import {
  loginValidator,
  registerValidator,
} from "../validators/auth.validator.js";
import validateMiddleware from "../middleware/validation.middleware.js";

const authRouter = Router();

authRouter.post(
  "/register",
  registerValidator,
  validateMiddleware,
  registerController,
);
authRouter.post("/login", loginValidator, validateMiddleware, loginController);

export default authRouter;
