require('dotenv').config();
const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');
const FoodItem = require('./models/FoodItem');

const restaurants = [
    {
        name: "Spice Garden",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop",
        description: "Authentic North Indian cuisine with rich curries, tandoor specialties, and freshly baked breads.",
        address: "12, MG Road, Connaught Place, New Delhi",
        isActive: true,
    },
    {
        name: "Burger Bliss",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop",
        description: "Gourmet burgers, loaded fries, and thick shakes — the ultimate comfort food stop.",
        address: "45, Brigade Road, Bangalore",
        isActive: true,
    },
    {
        name: "Sushi Sakura",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop",
        description: "Premium Japanese sushi, sashimi, and ramen crafted by expert chefs.",
        address: "8, Bandra West, Mumbai",
        isActive: true,
    },
    {
        name: "Pizza Paradiso",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop",
        description: "Wood-fired Neapolitan pizzas with hand-stretched dough, San Marzano tomatoes, and fresh mozzarella.",
        address: "22, Anna Salai, Chennai",
        isActive: true,
    },
    {
        name: "The Biryani House",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=800&auto=format&fit=crop",
        description: "Legendary Hyderabadi Dum Biryani slow-cooked to perfection with aromatic spices.",
        address: "67, Jubilee Hills, Hyderabad",
        isActive: true,
    },
];

const foodMenus = {
    "Spice Garden": [
        { name: "Butter Chicken", price: 320, category: "Main Course", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&auto=format&fit=crop" },
        { name: "Garlic Naan", price: 60, category: "Bread", image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&auto=format&fit=crop" },
        { name: "Dal Makhani", price: 250, category: "Main Course", image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&auto=format&fit=crop" },
        { name: "Paneer Tikka", price: 290, category: "Starters", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&auto=format&fit=crop" },
        { name: "Mango Lassi", price: 120, category: "Drinks", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&auto=format&fit=crop" },
        { name: "Gulab Jamun", price: 90, category: "Desserts", image: "https://images.unsplash.com/photo-1666188210910-a2b56e5fbdd7?w=400&auto=format&fit=crop" },
    ],
    "Burger Bliss": [
        { name: "Classic Smash Burger", price: 299, category: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop" },
        { name: "BBQ Bacon Burger", price: 349, category: "Burgers", image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&auto=format&fit=crop" },
        { name: "Loaded Cheese Fries", price: 199, category: "Sides", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&auto=format&fit=crop" },
        { name: "Veggie Crunch Burger", price: 249, category: "Burgers", image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&auto=format&fit=crop" },
        { name: "Chocolate Milkshake", price: 179, category: "Drinks", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&auto=format&fit=crop" },
    ],
    "Sushi Sakura": [
        { name: "Salmon Nigiri (6 pcs)", price: 480, category: "Nigiri", image: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&auto=format&fit=crop" },
        { name: "Dragon Roll", price: 550, category: "Rolls", image: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&auto=format&fit=crop" },
        { name: "Tonkotsu Ramen", price: 420, category: "Ramen", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&auto=format&fit=crop" },
        { name: "Edamame", price: 180, category: "Starters", image: "https://images.unsplash.com/photo-1569124589354-615739ae007b?w=400&auto=format&fit=crop" },
        { name: "Miso Soup", price: 120, category: "Soups", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&auto=format&fit=crop" },
        { name: "Matcha Ice Cream", price: 220, category: "Desserts", image: "https://images.unsplash.com/photo-1451483094248-d13e254b3bdb?w=400&auto=format&fit=crop" },
    ],
    "Pizza Paradiso": [
        { name: "Margherita", price: 349, category: "Pizza", image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&auto=format&fit=crop" },
        { name: "Pepperoni Feast", price: 449, category: "Pizza", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&auto=format&fit=crop" },
        { name: "BBQ Chicken Pizza", price: 479, category: "Pizza", image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&auto=format&fit=crop" },
        { name: "Garlic Bread", price: 149, category: "Sides", image: "https://images.unsplash.com/photo-1619985632461-f33748ef4bff?w=400&auto=format&fit=crop" },
        { name: "Tiramisu", price: 220, category: "Desserts", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&auto=format&fit=crop" },
        { name: "Fresh Lemonade", price: 99, category: "Drinks", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&auto=format&fit=crop" },
    ],
    "The Biryani House": [
        { name: "Hyderabadi Dum Biryani", price: 350, category: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03246963d29a?w=400&auto=format&fit=crop" },
        { name: "Chicken Biryani", price: 320, category: "Biryani", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&auto=format&fit=crop" },
        { name: "Veg Biryani", price: 260, category: "Biryani", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&auto=format&fit=crop" },
        { name: "Raita", price: 80, category: "Sides", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&auto=format&fit=crop" },
        { name: "Sheer Khurma", price: 140, category: "Desserts", image: "https://images.unsplash.com/photo-1666188210910-a2b56e5fbdd7?w=400&auto=format&fit=crop" },
        { name: "Mirchi Ka Salan", price: 150, category: "Sides", image: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=400&auto=format&fit=crop" },
    ],
};

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await Restaurant.deleteMany({});
        await FoodItem.deleteMany({});
        console.log('🗑️  Cleared existing restaurants and food items');

        // Insert restaurants
        const createdRestaurants = await Restaurant.insertMany(restaurants);
        console.log(`✅ Inserted ${createdRestaurants.length} restaurants`);

        // Insert food items for each restaurant
        let totalFoods = 0;
        for (const restaurant of createdRestaurants) {
            const menu = foodMenus[restaurant.name];
            if (menu) {
                const items = menu.map(item => ({ ...item, restaurantId: restaurant._id, isAvailable: true }));
                await FoodItem.insertMany(items);
                totalFoods += items.length;
                console.log(`  🍽️  ${restaurant.name}: ${items.length} items added`);
            }
        }

        console.log(`\n🎉 Seeding complete! ${createdRestaurants.length} restaurants, ${totalFoods} food items.`);
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding error:', err.message);
        process.exit(1);
    }
};

seed();
