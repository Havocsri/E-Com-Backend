const express = require("express");
const { registerUser, loginUser ,logoutUser, getProfile } = require("../controller/authController");
const { protect } = require("../middleware/authMiddleware");
const { authLimiter } = require("../middleware/rateLimitMiddleware");

// A router is a small group of routes
const router = express.Router();

// POST /api/auth/register -> create a new account
router.post("/register",authLimiter, registerUser);

// POST /api/auth/login -> log in and get a cookies.token
router.post("/login",authLimiter, loginUser);

// Log out and delete the login cookie
router.post("/logout", logoutUser);

// Get logged-in user profile
router.get("/profile", protect, getProfile);

module.exports = router;