const express = require("express");
const { registerUser, loginUser ,logoutUser } = require("../controller/authController");


// A router is a small group of routes
const router = express.Router();

// POST /api/auth/register -> create a new account
router.post("/register", registerUser);

// POST /api/auth/login -> log in and get a cookies.token
router.post("/login", loginUser);

// Log out and delete the login cookie
router.post("/logout", logoutUser);


module.exports = router;