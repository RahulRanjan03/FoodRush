const FoodItem = require('../models/FoodItem');
const { useCloudinary } = require('../config/cloudinary');

const getImageUrl = (req, file) => {
    if (useCloudinary) return file.path;
    return `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
};

// @desc    Create a food item for a restaurant
// @route   POST /api/foods/:restaurantId
// @access  Admin
const createFoodItem = async (req, res) => {
    try {
        const { name, price, category, isAvailable } = req.body;
        if (!req.file) {
            return res.status(400).json({ message: 'Food item image is required' });
        }
        const foodItem = await FoodItem.create({
            restaurantId: req.params.restaurantId,
            name,
            image: getImageUrl(req, req.file),
            price: Number(price),
            category,
            isAvailable: isAvailable !== undefined ? isAvailable : true,
        });
        res.status(201).json(foodItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all food items for a restaurant
// @route   GET /api/foods/:restaurantId
// @access  Public
const getFoodsByRestaurant = async (req, res) => {
    try {
        const foods = await FoodItem.find({ restaurantId: req.params.restaurantId }).sort({ createdAt: -1 });
        res.json(foods);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a food item
// @route   PUT /api/foods/:id
// @access  Admin
const updateFoodItem = async (req, res) => {
    try {
        const food = await FoodItem.findById(req.params.id);
        if (!food) {
            return res.status(404).json({ message: 'Food item not found' });
        }
        const { name, price, category, isAvailable } = req.body;
        food.name = name || food.name;
        food.price = price !== undefined ? Number(price) : food.price;
        food.category = category || food.category;
        if (isAvailable !== undefined) food.isAvailable = isAvailable;
        if (req.file) food.image = getImageUrl(req, req.file);
        const updated = await food.save();
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a food item
// @route   DELETE /api/foods/:id
// @access  Admin
const deleteFoodItem = async (req, res) => {
    try {
        const food = await FoodItem.findByIdAndDelete(req.params.id);
        if (!food) {
            return res.status(404).json({ message: 'Food item not found' });
        }
        res.json({ message: 'Food item deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createFoodItem, getFoodsByRestaurant, updateFoodItem, deleteFoodItem };
