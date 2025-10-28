// routes/adminProduct.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const adminAuth = require('../middlewares/adminAuth');
const upload = require('../middlewares/upload');
const path = require('path');

// Get all products
router.get('/products', adminAuth, async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ products });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Add product POST
router.post('/products', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, price, size, department } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';

    const product = new Product({ name, price, size, department, image });
    const savedProduct = await product.save();
    res.status(201).json({ 
      message: 'Product created successfully', 
      product: savedProduct 
    });
  } catch (error) {
    res.status(400).json({ error: 'Failed to create product' });
  }
});

// Get product by ID
router.get('/products/:id', adminAuth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ product });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Update product
router.put('/products/:id', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, price, size, department } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    const updateData = { name, price, size, department };
    if (image) updateData.image = image;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id, 
      updateData,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ 
      message: 'Product updated successfully', 
      product: updatedProduct 
    });
  } catch (error) {
    res.status(400).json({ error: 'Failed to update product' });
  }
});

// Delete product
router.delete('/products/:id', adminAuth, async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;
