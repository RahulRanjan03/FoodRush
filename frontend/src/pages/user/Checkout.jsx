import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { placeOrder } from '../../api'
import toast from 'react-hot-toast'

const Checkout = () => {
    const { cart, emptyCart } = useCart()
    const navigate = useNavigate()
    const [form, setForm] = useState({ deliveryAddress: '', paymentMethod: 'COD' })
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handlePlaceOrder = async (e) => {
        e.preventDefault()
        if (!form.deliveryAddress.trim()) {
            toast.error('Please enter a delivery address')
            return
        }
        setLoading(true)
        try {
            await placeOrder(form)
            await emptyCart()
            toast.success('Order placed successfully! 🎉')
            navigate('/orders')
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to place order')
        } finally {
            setLoading(false)
        }
    }

    if (!cart.items || cart.items.length === 0) {
        navigate('/cart')
        return null
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-10">
            <h1 className="section-title mb-8">Checkout 📦</h1>
            <div className="grid gap-6">
                {/* Order Summary */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold text-white mb-4">Order Summary</h2>
                    <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                        {cart.items.map((item) => {
                            const food = item.foodId
                            if (!food) return null
                            return (
                                <div key={food._id} className="flex justify-between items-center text-sm">
                                    <span className="text-gray-300">{food.name} × {item.quantity}</span>
                                    <span className="text-white font-semibold">₹{food.price * item.quantity}</span>
                                </div>
                            )
                        })}
                    </div>
                    <div className="border-t border-gray-700 pt-4 flex justify-between">
                        <span className="font-bold text-white">Total</span>
                        <span className="font-black text-xl text-brand-400">₹{cart.totalAmount}</span>
                    </div>
                </div>

                {/* Delivery Form */}
                <div className="card p-6">
                    <h2 className="text-lg font-bold text-white mb-4">Delivery Details</h2>
                    <form onSubmit={handlePlaceOrder} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Delivery Address</label>
                            <textarea
                                name="deliveryAddress"
                                required
                                rows={3}
                                value={form.deliveryAddress}
                                onChange={handleChange}
                                placeholder="Enter your full delivery address..."
                                className="input-field resize-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Payment Method</label>
                            <div className="flex gap-4">
                                {['COD', 'Online'].map((method) => (
                                    <label key={method} className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value={method}
                                            checked={form.paymentMethod === method}
                                            onChange={handleChange}
                                            className="accent-brand-500"
                                        />
                                        <span className="text-gray-300 text-sm">{method === 'COD' ? '💵 Cash on Delivery' : '💳 Online (Mock)'}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <button type="submit" disabled={loading} className="btn-primary w-full text-base">
                            {loading ? 'Placing Order...' : `Place Order – ₹${cart.totalAmount}`}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Checkout
