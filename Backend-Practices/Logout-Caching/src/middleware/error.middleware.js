import AppError from "../utils/AppError.js";

const globalErrorHandler = (err, req, res, next) => {
  let error = err;

  // Handle duplicate values, such as an already registered email
  if (error.code === 11000) {
    const field = Object.keys(error.keyValue || {})[0] || "Field";

    error = new AppError(`${field} already exists`, 409);
  }

  // Handle Mongoose validation errors
  if (error.name === "ValidationError") {
    error = new AppError(error.message, 400);
  }

  // Handle invalid MongoDB IDs
  if (error.name === "CastError") {
    error = new AppError("Invalid resource ID", 400);
  }

  const statusCode = error.statusCode || 500;

  // Hide unexpected internal errors in production
  const message =
    error.isOperational || process.env.NODE_ENV === "development"
      ? error.message
      : "Something went wrong";

  res.status(statusCode).json({
    success: false,
    message,

    // Show stack trace only during development
    ...(process.env.NODE_ENV === "development" && {
      stack: error.stack,
    }),
  });
};

export default globalErrorHandler;