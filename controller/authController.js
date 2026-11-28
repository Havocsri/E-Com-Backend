const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Make a login token for a user (valid for 7 days)
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// Build the user info we send back to the frontend
const formatUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  isAdmin: user.isAdmin,
  token: generateToken(user._id),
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

    // Check the password. If it matches, send back the user and token.
    if (user && (await user.matchPassword(password))) {
      return res.json(formatUser(user));
    }

    res.status(401).json({ message: "Wrong email or password" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser };