const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// Note: For simplicity, cart is stored in localStorage on frontend
// But we can store cart in database if needed

// @route   POST /api/cart/save
// @desc    Save cart to database (optional)
// @access  Private
router.post('/save', protect, async (req, res) => {
    try {
        const { cartItems } = req.body;
        // Here you would save cart to user's profile in database
        // For now, we'll just acknowledge receipt
        res.json({ message: 'Cart saved successfully', cartItems });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;