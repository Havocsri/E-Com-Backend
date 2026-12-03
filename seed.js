// Load the .env file so MONGO_URI is available
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("./models/User");

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);

    // Admin details come from .env
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
  
    if (!adminEmail || !adminPassword) {
      //console.log("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first");
      process.exit(1);
    }

    // Find existing admin
    const adminExists = await User.findOne({ email: adminEmail });
    if (!adminExists) {
      await User.create({
        name: "Admin",
        email: adminEmail,
        password: adminPassword,
        isAdmin: true,
      });
    } else {
      // Update existing user as admin
      adminExists.isAdmin = true;
      await adminExists.save();
    }

    console.log("Seed done:admin ready");
  } catch {
    // Stop the script with an error status
    process.exitCode = 1;
  } finally {
    // Close MongoDB connection
    await mongoose.disconnect();
  }
};

seedDatabase();