// Import mongoose, the tool we use to talk to MongoDB
const mongoose = require("mongoose");

// This function connects our app to the MongoDB database
const connectDB = async () => {
  try {
    
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    // If the connection fails, show the reason
    console.log("MongoDB connection failed:", error.message);

    // Stop the app, because it cannot work without the database
    process.exit(1);
  }
};


module.exports = connectDB;