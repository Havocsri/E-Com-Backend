const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");

// A router is a small group of routes
const router = express.Router();

// POST /api/auth/register -> create a new account
router.post("/register", registerUser);

// POST /api/auth/login -> log in and get a token
router.post("/login", loginUser);

module.exports = router;