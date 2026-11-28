// Import mongoose, the tool we use to talk to MongoDB
const mongoose = require("mongoose");

// This function connects our app to the MongoDB database
const connectDB = async () => {
  try {
    // Connect using the MONGO_URI address stored in .env
    await mongoose.connect(process.env.MONGO_URI);

    // Tell us in the terminal that the connection worked
    console.log("MongoDB connected");
  } catch (error) {
    // If the connection fails, show the reason
    console.log("MongoDB connection failed:", error.message);

    // Stop the app, because it cannot work without the database
    process.exit(1);
  }
};

// Export the function so server.js can use it
module.exports = connectDB;