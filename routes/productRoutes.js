const express = require("express");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controller/productController");

// Protect and adminOnly check login and admin rights
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Anyone can view products (no login needed)
router.get("/", getProducts);
router.get("/:id", getProductById);

// Only logged-in admins can add, change or delete products.
// The request goes through protect first, then adminOnly, then the controller.
router.post("/", protect, adminOnly, createProduct);
router.put("/:id", protect, adminOnly, updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;