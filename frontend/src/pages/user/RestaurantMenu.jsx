import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getRestaurant, getFoodsByRestaurant } from '../../api'
import FoodCard from '../../components/FoodCard'

const RestaurantMenu = () => {
    const { id } = useParams()
    const [restaurant, setRestaurant] = useState(null)
    const [foods, setFoods] = useState([])
    const [loading, setLoading] = useState(true)
    const [activeCategory, setActiveCategory] = useState('All')

    useEffect(() => {
        const load = async () => {
            try {
                const [rRes, fRes] = await Promise.all([getRestaurant(id), getFoodsByRestaurant(id)])
                setRestaurant(rRes.data)
                setFoods(fRes.data)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [id])

    const categories = ['All', ...new Set(foods.map((f) => f.category))]
    const filtered = activeCategory === 'All' ? foods : foods.filter((f) => f.category === activeCategory)

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-500" />
        </div>
    )
    if (!restaurant) return <div className="text-center py-20 text-gray-400">Restaurant not found</div>

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Hero Banner */}
            <div className="relative rounded-3xl overflow-hidden mb-10 h-64">
                <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-gray-950/30" />
                <div className="absolute bottom-6 left-6">
                    <h1 className="text-4xl font-black text-white mb-1">{restaurant.name}</h1>
                    <p className="text-gray-300">{restaurant.description}</p>
                    <p className="text-gray-400 text-sm mt-1">📍 {restaurant.address}</p>
                </div>
            </div>

            {/* Category filter */}
            <div className="flex gap-2 flex-wrap mb-8">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat
                                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Food Grid */}
            {filtered.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                    <p className="text-4xl mb-4">🍽️</p>
                    <p>No items in this category</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filtered.map((food) => (
                        <FoodCard key={food._id} food={food} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default RestaurantMenu
