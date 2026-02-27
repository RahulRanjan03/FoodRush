const express = require('express');
const router = express.Router();
const {
    createFoodItem,
    getFoodsByRestaurant,
    updateFoodItem,
    deleteFoodItem,
} = require('../controllers/foodController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { upload } = require('../config/cloudinary');

router.get('/:restaurantId', getFoodsByRestaurant);
router.post('/:restaurantId', protect, adminOnly, upload.single('image'), createFoodItem);
router.put('/:id', protect, adminOnly, upload.single('image'), updateFoodItem);
router.delete('/:id', protect, adminOnly, deleteFoodItem);

module.exports = router;
