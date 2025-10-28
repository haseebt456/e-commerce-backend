const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');
const adminAuth = require('../middlewares/adminAuth');
const upload = require('../middlewares/upload');

// Get all vehicles (admin)
router.get('/vehicles', adminAuth, async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.json({ vehicles });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch vehicles' });
  }
});

// Get vehicle by ID
router.get('/vehicles/:id', adminAuth, async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }
    res.json({ vehicle });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch vehicle' });
  }
});

// Create vehicle
router.post('/vehicles', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, brand, price, type } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';

    const vehicle = new Vehicle({ name, brand, price, type, image });
    const savedVehicle = await vehicle.save();
    
    res.status(201).json({
      message: 'Vehicle created successfully',
      vehicle: savedVehicle
    });
  } catch (error) {
    res.status(400).json({ error: 'Failed to create vehicle' });
  }
});

// Update vehicle
router.put('/vehicles/:id', adminAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, brand, price, type } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    const updateData = { name, brand, price, type };
    if (image) updateData.image = image;

    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedVehicle) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    res.json({
      message: 'Vehicle updated successfully',
      vehicle: updatedVehicle
    });
  } catch (error) {
    res.status(400).json({ error: 'Failed to update vehicle' });
  }
});

// Delete vehicle
router.delete('/vehicles/:id', adminAuth, async (req, res) => {
  try {
    const deletedVehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!deletedVehicle) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }
    res.json({ message: 'Vehicle deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete vehicle' });
  }
});

module.exports = router;
