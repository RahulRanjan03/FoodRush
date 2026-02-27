const Restaurant = require('../models/Restaurant');
const { cloudinary, useCloudinary } = require('../config/cloudinary');

// Helper: get the image URL regardless of storage type
const getImageUrl = (req, file) => {
    if (useCloudinary) return file.path; // Cloudinary returns full URL in file.path
    return `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
};

// @desc    Create a restaurant
// @route   POST /api/restaurants
// @access  Admin
const createRestaurant = async (req, res) => {
    try {
        const { name, description, address, isActive } = req.body;
        if (!req.file) {
            return res.status(400).json({ message: 'Restaurant image is required' });
        }
        const restaurant = await Restaurant.create({
            name,
            image: getImageUrl(req, req.file),
            description,
            address,
            isActive: isActive !== undefined ? isActive : true,
        });
        res.status(201).json(restaurant);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all restaurants
// @route   GET /api/restaurants
// @access  Public
const getRestaurants = async (req, res) => {
    try {
        const restaurants = await Restaurant.find().sort({ createdAt: -1 });
        res.json(restaurants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single restaurant
// @route   GET /api/restaurants/:id
// @access  Public
const getRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if (!restaurant) {
            return res.status(404).json({ message: 'Restaurant not found' });
        }
        res.json(restaurant);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a restaurant
// @route   PUT /api/restaurants/:id
// @access  Admin
const updateRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if (!restaurant) {
            return res.status(404).json({ message: 'Restaurant not found' });
        }
        const { name, description, address, isActive } = req.body;
        restaurant.name = name || restaurant.name;
        restaurant.description = description || restaurant.description;
        restaurant.address = address || restaurant.address;
        if (isActive !== undefined) restaurant.isActive = isActive;
        if (req.file) {
            if (useCloudinary && restaurant.image) {
                const publicId = restaurant.image.split('/').slice(-1)[0].split('.')[0];
                await cloudinary.uploader.destroy(`food-delivery/${publicId}`).catch(() => { });
            }
            restaurant.image = getImageUrl(req, req.file);
        }
        const updated = await restaurant.save();
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a restaurant
// @route   DELETE /api/restaurants/:id
// @access  Admin
const deleteRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
        if (!restaurant) {
            return res.status(404).json({ message: 'Restaurant not found' });
        }
        res.json({ message: 'Restaurant deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createRestaurant,
    getRestaurants,
    getRestaurant,
    updateRestaurant,
    deleteRestaurant,
};
