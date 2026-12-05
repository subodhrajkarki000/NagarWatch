import express from "express";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../controllers/authController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected user route
router.get("/me", protect, getCurrentUser);

// Logout route
router.post("/logout", logoutUser);

// Citizen access test
router.get(
  "/citizen-test",
  protect,
  authorize("citizen"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Citizen access granted",
    });
  }
);

// Municipality staff access test
router.get(
  "/staff-test",
  protect,
  authorize("municipality_staff", "admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Municipality staff access granted",
    });
  }
);

// Administrator access test
router.get(
  "/admin-test",
  protect,
  authorize("admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Administrator access granted",
    });
  }
);

export default router;