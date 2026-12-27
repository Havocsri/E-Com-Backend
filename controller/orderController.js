const Order = require("../models/Order");
const Product = require("../models/Product");
const Cart = require("../models/cart");

const createOrder = async (req, res) => {
  try {
    
    const { items, shippingAddress, buyNow } = req.body;

    // An order needs at least one item
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    // The address must be filled in
    if (!shippingAddress || !shippingAddress.trim()) {
      return res.status(400).json({ message: "Shipping address is required" });
    }

    const orderItems = [];
    let totalPrice = 0;

    // Step 1: check every product and its stock BEFORE changing anything
    for (const item of items) {
      const product = await Product.findById(item.product).select("stock price name images").lean();
      if (!product) {
        return res.status(404).json({ message: "A product in your cart was not found" });
      }

      const qty = Number(item.qty);
      if (!qty || qty < 1) {
        return res.status(400).json({ message: "Quantity must be at least 1" });
      }

      // If not enough stock, stop and tell the user how many are left
      if (product.stock < qty) {
        return res.status(400).json({ message: `Only ${product.stock} left of ${product.name}` });
      }

      // Use the price from the database, so the frontend cannot change it
      totalPrice += product.price * qty;

      // Copy the product details into the order
      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        qty,
        images: product.images[0],
      });
    }

    // Step 2: all checks passed, so reduce the stock of each product
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.qty } });
    }

    // Step 3: save the order for the logged-in user
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalPrice,
      shippingAddress: shippingAddress.trim(),
    });
     
        // Clear cart only for normal cart checkout
          if (!buyNow) {
             await Cart.findOneAndUpdate(
             { user: req.user._id },
               { items: [] }
             );
           }
      
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get the logged-in user's own orders
const getMyOrders = async (req, res) => {
  try {
    // Find only this user's orders, newest first
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get every order in the shop (admin only)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Change one order's status (admin only)
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["Pending", "Shipped", "Delivered"];

    // Only these three values are allowed
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    // Find the order and save the new status. new: true returns the updated order.
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };