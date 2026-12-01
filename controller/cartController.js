const Cart = require("../models/cart");
const Product = require("../models/Product");

// Find this user's cart. If they do not have one yet, create an empty cart.
const findOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }

  return cart;
};

// Get the cart with full product details (name, price, image, stock)
const getCart = async (req, res) => {
  try {
    const cart = await findOrCreateCart(req.user._id);

    // populate() replaces each product id with the real product data
    await cart.populate("items.product");

    // Make a simple list for the frontend. Skip products that were deleted.
    const items = cart.items
      .filter((item) => item.product)
      .map((item) => ({
        _id: item.product._id,
        name: item.product.name,
        price: item.product.price,
        images: item.product.images,
        stock: item.product.stock,
        qty: item.qty,
        originalPrice: item.product.originalPrice,
        discount: item.product.discount
      }));

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add a product to the cart. If it is already there, increase its quantity.
const addToCart = async (req, res) => {
  try {
    const { productId } = req.params;

    // Use the qty sent in the body. If none is sent, add 1.
    const qty = Number(req.body.qty) || 1;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const cart = await findOrCreateCart(req.user._id);
    const existing = cart.items.find((item) => item.product.toString() === productId);

    // The new total quantity for this product
    const newQty = existing ? existing.qty + qty : qty;

    // Do not allow more than the stock we have
    if (newQty > product.stock) {
      return res.status(400).json({ message: `Only ${product.stock} left of ${product.name}` });
    }

    if (existing) {
      existing.qty = newQty;
    } else {
      cart.items.push({ product: productId, qty });
    }

    await cart.save();
    res.json({ message: "Added to cart" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Change the quantity of one product in the cart (for the + and - buttons)
const updateCartQty = async (req, res) => {
  try {
    const { productId } = req.params;
    const qty = Number(req.body.qty);

    // Quantity must be a number of at least 1
    if (!qty || qty < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Do not allow more than the stock we have
    if (qty > product.stock) {
      return res.status(400).json({ message: `Only ${product.stock} left of ${product.name}` });
    }

    const cart = await findOrCreateCart(req.user._id);
    const item = cart.items.find((i) => i.product.toString() === productId);

    if (!item) {
      return res.status(404).json({ message: "Item not in cart" });
    }

    item.qty = qty;
    await cart.save();

    res.json({ message: "Quantity updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove one product from the cart
const removeFromCart = async (req, res) => {
  try {
    const cart = await findOrCreateCart(req.user._id);

    // Keep every item except the one being removed
    cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);

    await cart.save();
    res.json({ message: "Removed from cart" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Empty the whole cart
const clearCart = async (req, res) => {
  try {
    const cart = await findOrCreateCart(req.user._id);

    cart.items = [];
    await cart.save();
   
    res.json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCart, addToCart, updateCartQty, removeFromCart, clearCart };