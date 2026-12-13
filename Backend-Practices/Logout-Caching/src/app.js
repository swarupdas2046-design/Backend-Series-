import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";

import authRoutes from "./routes/auth.routes.js";
import notFound from "./middleware/notFound.middleware.js";
import globalErrorHandler from "./middleware/error.middleware.js";
import cacheInstance from "./config/cashe.js";

const app = express();

cacheInstance.on("connect",()=>{
  console.log("Redis connected SuccessFully ✅");
})

cacheInstance.on("error",(error)=>{
  console.log("redis error:--->",error);
  
})

// Add basic security-related HTTP headers
app.use(helmet());

// Allow requests from our frontend
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true, // Allow cookies in cross-origin requests
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Read cookies from incoming requests
app.use(cookieParser());

// Health-check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running successfully 🚀",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Handle requests to unknown routes
app.use(notFound);

// Global error handler must be registered last
app.use(globalErrorHandler);

export default app;