require("dotenv").config();

// Import express, the framework that handles web requests
const express = require("express");

// Import cors, which lets the frontend (a different port) call this server
const cors = require("cors");

// Import the function that connects to MongoDB
const connectDB = require("./config/db");

// Import the auth routes (register and login)
const authRoutes = require("./routes/authRoutes");

// Import the product routes (list, detail, admin add/edit/delete)
const productRoutes = require("./routes/productRoutes");

// Import the order routes (place order, my orders, admin orders)
const orderRoutes = require("./routes/orderRoutes");

// Import the cart routes (view, add, change quantity, remove, clear)
const cartRoutes = require("./routes/cartRoutes");

// Import the favorite routes (heart button add and remove)
const favoriteRoutes = require("./routes/favRoutes");


const cookieParser = require("cookie-parser");

// Create the express app. "app" is our server.
const app = express();

connectDB();

app.use(cors({
  origin: ["http://localhost:5173",
    "https://lavirs-ecommerce.netlify.app"],
    credentials: true
}));

// Let the server read JSON sent in request bodies
app.use(express.json());


// Read cookies from every request (needed to find the login token)
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("E-commerce API is running");
});

// Every URL starting with /api/ goes to authRoutes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/favorites", favoriteRoutes);

const PORT = process.env.PORT || 5000;

// Start listening for requests
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});