import userModel from "../models/user.model.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const registerController = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const isExisted = await userModel.findOne({ email });

  if (isExisted) throw new ApiError(400, "Email is already registered");

  const newUser = await userModel.create({
    name,
    email,
    password,
  });

  return res
    .status(201)
    .json(new ApiResponse("User registered successfully", newUser));
});

export const loginController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const isExisted = await userModel.findOne({ email });

  if (!isExisted) throw new ApiError(401, "Invalid Credentials");

  if (!isExisted.comparePassword(password)) throw new ApiError(401, "Invalid Credentials");

  return res.status(200).json(new ApiResponse("User Login SuccessFully"));
});
