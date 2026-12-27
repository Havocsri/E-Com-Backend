const Product = require("../models/Product");

// Get all products. If search=shoe is given, only products with that word in the name are returned.
const getProducts = async (req, res) => {
  try {
    // Build the search filter. "i" means ignore capital or small letters.
    const filter = req.query.search
      ? { name: { $regex: req.query.search, $options: "i" } }
      : {};

    // Find the products, newest first
    const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get one product using its id from the URL
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).lean();

    // If no product has this id, say so
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add a new product (admin only)
const createProduct = async (req, res) => {
  try {
    // Save the product using the data sent in the request body
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Change a product (admin only)
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,           // Return the product after the change
      runValidators: true, // Check the model rules again
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a product (admin only)
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };