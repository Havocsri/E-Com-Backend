require("dotenv").config();

// Import express, the framework that handles web requests
const express = require("express");

// Import cors, which lets the frontend (a different port) call this server
const cors = require("cors");

// Import the function that connects to MongoDB
const connectDB = require("./config/db");

// Create the express app. "app" is our server.
const app = express();

connectDB();

// Allow requests from other origins (the React app runs on another port)
app.use(cors());

// Let the server read JSON sent in request bodies
app.use(express.json());

// A simple test route. Open http://localhost:5000 in the browser to check the server is alive.
app.get("/", (req, res) => {
  res.send("E-commerce API is running");
});

const PORT = process.env.PORT || 5000;

// Start listening for requests
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});