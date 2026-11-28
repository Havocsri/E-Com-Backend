const express = require("express");
const { getFavorites, toggleFavorite } = require("../controller/favController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// See my favorites (login needed)
router.get("/", protect, getFavorites);

// Add or remove one product from favorites (login needed)
router.post("/:productId", protect, toggleFavorite);

module.exports = router;