const express = require("express");
const {
  getCart,
  addToCart,
  updateCartQty,
  removeFromCart,
  clearCart,
} = require("../controller/cartController");

// protect checks that the user is logged in
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Every cart route needs login, because each user has their own cart
router.get("/", protect, getCart);           // See my cart
router.delete("/", protect, clearCart);      // Empty my cart
router.post("/:productId", protect, addToCart);       // Add a product
router.put("/:productId", protect, updateCartQty);    // Change quantity (+ / -)
router.delete("/:productId", protect, removeFromCart); // Remove one product

module.exports = router;