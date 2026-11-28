const mongoose = require("mongoose");

// Describe what a Cart looks like in the database
const cartSchema = new mongoose.Schema(
  {
    // Which user owns this cart. unique means one cart per user.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    // The products in the cart, with how many of each
    items: [
      {
       
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        // How many of this product. Must be at least 1.
        qty: { type: Number, default: 1, min: 1 },
      },
    ],
  },
  { timestamps: true } // Adds createdAt and updatedAt automatically
);

module.exports = mongoose.model("Cart", cartSchema);