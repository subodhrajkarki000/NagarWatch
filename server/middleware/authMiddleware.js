import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";

// Authentication middleware
export const protect = async (req, res, next) => {
  const token = req.cookies?.token;

  // Check if token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized. Please log in",
    });
  }

  let decoded;

  // Verify JWT token
  try {
    decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      {
        algorithms: ["HS256"],
      }
    );

    if (!mongoose.isValidObjectId(decoded.id)) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token",
      });
    }

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }

  try {
    // Find authenticated user
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // Check account status
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account has been deactivated",
      });
    }

    // Attach user to request
    req.user = user;

    // Continue to controller
    next();

  } catch (error) {
    console.error("Authentication error:", error.name);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Role-based authorization middleware
export const authorize = (...roles) => {
  return (req, res, next) => {

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied. Insufficient permissions",
      });
    }

    next();
  };
};