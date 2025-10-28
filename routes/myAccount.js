let express = require('express');
let router = express.Router();
const Order = require('../models/Order');

// Get user account and orders
router.get('/', async (req, res) => {
  try {
    if (!req.session.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const user = req.session.user;
    // Find orders belonging only to the logged-in user
    const orders = await Order.find({ user: user._id }).sort({ createdAt: -1 });

    res.json({ 
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
        // Don't send sensitive info like password
      },
      orders 
    });
  } catch (err) {
    console.error('Error fetching account data:', err);
    res.status(500).json({ error: 'Failed to fetch account data' });
  }
});

module.exports = router;
