const express = require("express");
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controller/orderController");

// protect checks login, adminOnly checks admin rights
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Logged-in users can place an order and see their own orders.
// "/mine" is written before "/:id" in later routes so it is not mistaken for an id.
router.post("/", protect, createOrder);
router.get("/mine", protect, getMyOrders);

// Only admins can see all orders and change an order's status
router.get("/", protect, adminOnly, getAllOrders);
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

module.exports = router;