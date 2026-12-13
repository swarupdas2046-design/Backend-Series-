import AppError from "../utils/AppError.js";

// Run when no route matches the requested URL
const notFound = (req, res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

export default notFound;