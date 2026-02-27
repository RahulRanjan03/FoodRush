const express = require('express');
const router = express.Router();
const {
    createRestaurant,
    getRestaurants,
    getRestaurant,
    updateRestaurant,
    deleteRestaurant,
} = require('../controllers/restaurantController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');
const { upload } = require('../config/cloudinary');

router.get('/', getRestaurants);
router.get('/:id', getRestaurant);
router.post('/', protect, adminOnly, upload.single('image'), createRestaurant);
router.put('/:id', protect, adminOnly, upload.single('image'), updateRestaurant);
router.delete('/:id', protect, adminOnly, deleteRestaurant);

module.exports = router;
