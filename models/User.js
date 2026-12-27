const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Describe what a User looks like in the database
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    // Each email can be used only once
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },

    // Password must be at least 6 characters
    password: {
      type: String, required: true, minlength: 8,
      match: [
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
        "Password must contain uppercase, lowercase and a number",
      ]
    },

    // true means this user can manage the shop (admin)
        isAdmin: { type: Boolean, default: false },
    
            // The product ids this user has marked as favorite (heart button)
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
  },
  { timestamps: true }
);


userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  // number of hashing round
  this.password = await bcrypt.hash(this.password, 10);
});

// Check if the typed password matches the saved  one
userSchema.methods.matchPassword = function (enteredPassword) {

  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);