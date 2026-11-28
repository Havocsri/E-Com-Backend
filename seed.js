// Load the .env file so MONGO_URI is available
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");
const User = require("./models/User");

// Sample products to fill the shop
const products = [
  { name: "Wireless Headphones", description: "Comfortable headphones with 20 hours of battery.", price: 2499, image: "https://picsum.photos/seed/headphones/600/450", stock: 10 },
  { name: "Smart Watch", description: "Track your steps, heart rate and sleep.", price: 4999, image: "https://picsum.photos/seed/watch/600/450", stock: 5 },
  { name: "Running Shoes", description: "Light shoes made for daily running.", price: 1899, image: "https://picsum.photos/seed/shoes/600/450", stock: 20 },
  { name: "Backpack", description: "Roomy bag with a laptop sleeve.", price: 1499, image: "https://picsum.photos/seed/backpack/600/450", stock: 15 },
];

// Clear old products, add samples, and create the admin account if it is missing
const seedDatabase = async () => {
  // Connect to MongoDB
  await mongoose.connect(process.env.MONGO_URI);

  // Remove old products and add the sample ones
  await Product.deleteMany();
  await Product.insertMany(products);


 // Admin details come from .env
const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;
  
   if (!adminEmail || !adminPassword) {
    //console.log("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first");
    process.exit(1);
  }

  // Create the admin only if it does not exist yet
  const adminExists = await User.findOne({ email: adminEmail });
  if (!adminExists) {
    await User.create({
      name: "Admin",
      email: adminEmail,
      password: adminPassword,
      isAdmin: true,
    });
  }

  console.log("Seed done: products and admin ready");

  // Close the script
  process.exit();
};

seedDatabase();