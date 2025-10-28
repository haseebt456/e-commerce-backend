let express = require('express');
let router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Get home data (featured products, categories, etc. if needed)
router.get('/', (req, res) => {
  res.json({
    isAuthenticated: !!req.session.user,
    user: req.session.user ? {
      _id: req.session.user._id,
      name: req.session.user.name,
      email: req.session.user.email,
      role: req.session.user.role
    } : null
  });
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid password' });
    }

    // Store user in session
    req.session.user = user;
    req.session.cart = [];

    res.json({
      message: 'Logged in successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { role, name, email, password, confirmPassword } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      name,
      email,
      password: hashedPassword,
      role: [role]
    });

    await user.save();
    res.status(201).json({ 
      message: 'Registration successful',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Logout user
router.post('/logout', (req, res) => {
  req.session.user = null;
  req.session.cart = [];
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;