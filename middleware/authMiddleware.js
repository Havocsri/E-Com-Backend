const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Check the request has a valid login token.
// Routes that need login will use this before running.
const protect = async (req, res, next) => {
  let token= req.cookies.token;;

  // The token is sent in the header like: "Bearer abc123"
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      
    
    token = req.headers.authorization.split(" ")[1];
  }

  // No token means the user is not logged in
  if (!token) {
    return res.status(401).json({ message: "Please login first" });
  }

  try {
    // Check the token is real and read the user id from it
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find that user in the database (without the password)
    req.user = await User.findById(decoded.id).select("-password");

    // If the user was deleted, block the request
    if (!req.user) {
      return res.status(401).json({ message: "User not found, please login again" });
    }

    // Everything is fine, go to the next step
    next();
  } catch (error) {
       console.log("JWT error:", error.message);
    // The token is fake or expired
    res.status(401).json({ message: "Your login expired, please login again" });
  }
};

// Check that the logged-in user is an admin. Use this after protect.
const adminOnly = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    return next();
  }
  res.status(403).json({ message: "Admins only" });
};

module.exports = { protect, adminOnly };