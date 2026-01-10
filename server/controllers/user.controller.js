import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";


export const getUserDashboard = asyncHandler(async (req, res) => {
  res.json({
    message: `Welcome ${req.user.name}`,
    user: req.user,
  });
});


export const getUserProfile = asyncHandler(async (req, res) => {
  res.json(req.user);
});


export const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const { name, email, password } = req.body;

  // Email validation (basic)
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400);
      throw new Error("Invalid email format");
    }
    user.email = email;
  }

  if (name) user.name = name;

  // Password update (hashed via pre-save hook)
  if (password) {
    if (password.length < 6) {
      res.status(400);
      throw new Error("Password must be at least 6 characters");
    }
    user.password = password;
  }

  const updatedUser = await user.save();

  res.json({
    _id: updatedUser._id,
    name: updatedUser.name,
    email: updatedUser.email,
    role: updatedUser.role,
  });
});
