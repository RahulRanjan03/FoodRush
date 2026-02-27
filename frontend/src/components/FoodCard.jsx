import toast from 'react-hot-toast'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const FoodCard = ({ food }) => {
    const { addItem } = useCart()
    const { isAuthenticated } = useAuth()
    const navigate = useNavigate()

    const handleAddToCart = async () => {
        if (!isAuthenticated) {
            navigate('/login')
            return
        }
        const result = await addItem(food._id, 1)
        if (result?.success !== false) {
            toast.success(`${food.name} added to cart!`)
        } else {
            toast.error(result.message || 'Could not add item')
        }
    }

    return (
        <div className="card group">
            <div className="relative overflow-hidden h-44">
                <img
                    src={food.image}
                    alt={food.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent" />
                <span className="absolute top-3 left-3 bg-gray-900/80 text-brand-400 text-xs px-2.5 py-1 rounded-full font-medium backdrop-blur-sm">
                    {food.category}
                </span>
                {!food.isAvailable && (
                    <span className="absolute top-3 right-3 bg-red-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                        Unavailable
                    </span>
                )}
            </div>
            <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                    <h3 className="text-base font-bold text-white leading-tight">{food.name}</h3>
                    <span className="text-brand-400 font-bold text-lg ml-2 shrink-0">₹{food.price}</span>
                </div>
                <button
                    onClick={handleAddToCart}
                    disabled={!food.isAvailable}
                    className="btn-primary w-full text-sm py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {food.isAvailable ? '+ Add to Cart' : 'Unavailable'}
                </button>
            </div>
        </div>
    )
}

export default FoodCard
