const User = require("../models/User");

const getFavorites = async (req, res) => {
  try {
    // replaces each product id with the real product data
    const user = await User.findById(req.user._id).populate("favorites");
    res.json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add the product to favorites if it is not there, remove it if it is
const toggleFavorite = async (req, res) => {
  try {
    const productId = req.params.productId;
    const user = await User.findById(req.user._id);

    // Check if this product is already in the list
    const index = user.favorites.findIndex((id) => id.toString() === productId);

    if (index === -1) {
      user.favorites.push(productId);
    } else {
      // Already in the list, so remove it
      user.favorites.splice(index, 1);
    }

    await user.save();

    // Send back the ids so the frontend can update the heart
    res.json({ favorites: user.favorites });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getFavorites, toggleFavorite };