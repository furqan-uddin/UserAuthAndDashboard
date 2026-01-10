import express from "express";
import protect from "../middleware/auth.middleware.js";
import isAdmin from "../middleware/role.middleware.js";
import {
  getAdminDashboard,
  getAllUsers,
  deleteUser,
} from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/dashboard", protect, isAdmin, getAdminDashboard);
router.get("/users", protect, isAdmin, getAllUsers);
router.delete("/users/:id", protect, isAdmin, deleteUser);

export default router;
