import { useCart } from '../../context/CartContext'
import { Link, useNavigate } from 'react-router-dom'

const Cart = () => {
    const { cart, cartLoading, removeItem, updateQuantity } = useCart()
    const navigate = useNavigate()

    if (cartLoading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-500" />
        </div>
    )

    if (!cart.items || cart.items.length === 0) return (
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
            <p className="text-6xl mb-4">🛒</p>
            <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
            <p className="text-gray-400 mb-8">Add some delicious food items to get started!</p>
            <Link to="/" className="btn-primary inline-block">Browse Restaurants</Link>
        </div>
    )

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">
            <h1 className="section-title mb-8">Your Cart 🛒</h1>
            <div className="space-y-4 mb-8">
                {cart.items.map((item) => {
                    const food = item.foodId
                    if (!food) return null
                    return (
                        <div key={food._id} className="card p-4 flex items-center gap-4">
                            <img
                                src={food.image}
                                alt={food.name}
                                className="w-20 h-20 rounded-xl object-cover shrink-0"
                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100' }}
                            />
                            <div className="flex-1">
                                <h3 className="font-bold text-white">{food.name}</h3>
                                <p className="text-brand-400 font-semibold">₹{food.price}</p>
                            </div>
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => updateQuantity(food._id, item.quantity - 1)}
                                    className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 text-white font-bold flex items-center justify-center transition-all"
                                >−</button>
                                <span className="text-white font-semibold w-6 text-center">{item.quantity}</span>
                                <button
                                    onClick={() => updateQuantity(food._id, item.quantity + 1)}
                                    className="w-8 h-8 rounded-full bg-brand-600 hover:bg-brand-500 text-white font-bold flex items-center justify-center transition-all"
                                >+</button>
                            </div>
                            <p className="text-white font-bold w-20 text-right">₹{food.price * item.quantity}</p>
                            <button
                                onClick={() => removeItem(food._id)}
                                className="text-red-400 hover:text-red-300 text-xl transition-colors ml-2"
                            >✕</button>
                        </div>
                    )
                })}
            </div>

            {/* Summary */}
            <div className="card p-6">
                <div className="flex justify-between items-center mb-6">
                    <span className="text-gray-400 text-lg">Total Amount</span>
                    <span className="text-2xl font-black text-white">₹{cart.totalAmount}</span>
                </div>
                <button onClick={() => navigate('/checkout')} className="btn-primary w-full text-base">
                    Proceed to Checkout →
                </button>
            </div>
        </div>
    )
}

export default Cart
