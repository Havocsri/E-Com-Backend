const mongoose = require("mongoose");

// Describe what an Order looks like in the database
const orderSchema = new mongoose.Schema(
  {
    // Which user placed this order
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // The products in this order. We copy name and price here,
    // so the order stays correct even if the product changes later.
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        name: String,
        price: Number,
        qty: Number,
        images: String,
      },
    ],

    // Total amount to pay
    totalPrice: { type: Number, required: true },
    
    shippingAddress: { type: String, required: true },

    //Default payment method is Cash on Delivery
    paymentMethod: { type: String, default: "Cash on Delivery" },

    // Order progress. It can only be one of these three values.
    status: {
      type: String,
      enum: ["Pending", "Shipped", "Delivered",],
      default: "Pending",
    },
  },
  { timestamps: true } // Adds createdAt and updatedAt automatically
);
// Index orders by user and newest date
orderSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model("Order", orderSchema);