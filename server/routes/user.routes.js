import express from "express";
import protect from "../middleware/auth.middleware.js";
import {
  getUserDashboard,
  getUserProfile,
  updateUserProfile
} from "../controllers/user.controller.js";

const router = express.Router();

router.get("/dashboard", protect, getUserDashboard);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);

export default router;
