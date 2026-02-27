const Cart = require('../models/Cart');
const FoodItem = require('../models/FoodItem');

// Helper: recalculate total
const calcTotal = async (items) => {
    let total = 0;
    for (const item of items) {
        const food = await FoodItem.findById(item.foodId);
        if (food) total += food.price * item.quantity;
    }
    return total;
};

// @desc    Get user cart
// @route   GET /api/cart
// @access  User
const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id }).populate('items.foodId');
        if (!cart) return res.json({ items: [], totalAmount: 0 });
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add / update item in cart
// @route   POST /api/cart/add
// @access  User
const addToCart = async (req, res) => {
    try {
        const { foodId, quantity } = req.body;
        if (!foodId) return res.status(400).json({ message: 'foodId is required' });

        const food = await FoodItem.findById(foodId);
        if (!food) return res.status(404).json({ message: 'Food item not found' });

        let cart = await Cart.findOne({ userId: req.user._id });
        if (!cart) {
            cart = new Cart({ userId: req.user._id, items: [], totalAmount: 0 });
        }

        const existingIndex = cart.items.findIndex(
            (i) => i.foodId.toString() === foodId
        );

        const qty = quantity ? Number(quantity) : 1;
        if (existingIndex > -1) {
            if (qty <= 0) {
                cart.items.splice(existingIndex, 1);
            } else {
                cart.items[existingIndex].quantity = qty;
            }
        } else {
            if (qty > 0) {
                cart.items.push({ foodId, quantity: qty });
            }
        }

        cart.totalAmount = await calcTotal(cart.items);
        await cart.save();

        const populated = await Cart.findById(cart._id).populate('items.foodId');
        res.json(populated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:foodId
// @access  User
const removeFromCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user._id });
        if (!cart) return res.status(404).json({ message: 'Cart not found' });

        cart.items = cart.items.filter(
            (i) => i.foodId.toString() !== req.params.foodId
        );
        cart.totalAmount = await calcTotal(cart.items);
        await cart.save();

        const populated = await Cart.findById(cart._id).populate('items.foodId');
        res.json(populated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Clear entire cart
// @route   DELETE /api/cart/clear
// @access  User
const clearCart = async (req, res) => {
    try {
        await Cart.findOneAndUpdate(
            { userId: req.user._id },
            { items: [], totalAmount: 0 },
            { new: true }
        );
        res.json({ message: 'Cart cleared' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getCart, addToCart, removeFromCart, clearCart };
