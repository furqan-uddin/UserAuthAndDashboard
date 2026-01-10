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
