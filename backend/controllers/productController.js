const Product = require('../models/Product');

// Predefined categories
const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Sports', 'Home', 'General'];

// Get products with filters, search, pagination
const getProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search, page = 1, limit = 6 } = req.query;

    let filter = {};
    if(category) filter.category = category;
    if(minPrice || maxPrice) filter.price = {};
    if(minPrice) filter.price.$gte = Number(minPrice);
    if(maxPrice) filter.price.$lte = Number(maxPrice);
    if(search) filter.name = { $regex: search, $options: 'i' };

    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .skip((page-1)*limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    res.json({ total, page: Number(page), pages: Math.ceil(total/limit), products, categories: CATEGORIES });
  } catch(err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
};

// Create product
const createProduct = async (req, res) => {
  try {
    const { category } = req.body;
    if(category && !CATEGORIES.includes(category)) req.body.category = 'General';

    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch(err) {
    res.status(400).json({ message: 'Error creating product', error: err });
  }
};

// Update product
const updateProduct = async (req, res) => {
  try {
    const { category } = req.body;
    if(category && !CATEGORIES.includes(category)) req.body.category = 'General';

    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if(!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch(err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if(!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch(err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
