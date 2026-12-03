const jwt = require("jsonwebtoken");
const User = require("../models/User");

const days = 50;
const isProduction = process.env.NODE_ENV === "production";
//expires after 50 days 
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: `${days}d` });


// Put the token inside a cookie named "token"
const sendTokenCookie = (res, user) => {
  res.cookie("token", generateToken(user._id), {
    httpOnly: true,   
    sameSite: isProduction ? "none" : "lax",  
    secure:isProduction, 
    maxAge: days * 24 * 60 * 60 * 1000, // Same time as the token, in milliseconds
  });
};


// Build the user info we send back to the frontend
const formatUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  isAdmin: user.isAdmin,
});

// Create a new account and log the user
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check that this email is not already used
    const exists = await User.findOne({ email: email?.toLowerCase() });
    if (exists) {
      return res.status(400).json({ message: "This email is already registered" });
    }

    // Save the user (the password is inside the model)
    const user = await User.create({ name, email, password });
    sendTokenCookie(res, user);
    res.status(201).json(formatUser(user));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Log in an existing user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the user by email
    const user = await User.findOne({ email: email?.toLowerCase() });

    // If the password matches, save the cookie and send user info
    if (user && (await user.matchPassword(password))) {
      sendTokenCookie(res, user);
      return res.json(formatUser(user));
    }

    res.status(401).json({ message: "Wrong email or password" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Log out by deleting the cookie
const logoutUser = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
};

// Get logged-in user details
const getProfile = async (req, res) => {
  try {
    res.json(req.user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser,logoutUser,
  getProfile};