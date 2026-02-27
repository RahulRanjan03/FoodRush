import { useState, useEffect } from 'react'
import { getUserOrders } from '../../api'

const STATUS_COLORS = {
    Pending: 'bg-yellow-500/20 text-yellow-400',
    Preparing: 'bg-blue-500/20 text-blue-400',
    'Out for Delivery': 'bg-purple-500/20 text-purple-400',
    Delivered: 'bg-green-500/20 text-green-400',
    Cancelled: 'bg-red-500/20 text-red-400',
}

const STATUS_ICONS = {
    Pending: '⏳',
    Preparing: '👨‍🍳',
    'Out for Delivery': '🛵',
    Delivered: '✅',
    Cancelled: '❌',
}

const OrderHistory = () => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await getUserOrders()
                setOrders(res.data)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchOrders()
    }, [])

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-500" />
        </div>
    )

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">
            <h1 className="section-title mb-2">Your Orders 📋</h1>
            <p className="text-gray-400 mb-8">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>

            {orders.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-5xl mb-4">📦</p>
                    <p className="text-gray-400">No orders yet. Go grab something delicious!</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="card p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <p className="text-xs text-gray-500 font-mono">#{order._id.slice(-8).toUpperCase()}</p>
                                    <p className="text-sm text-gray-400">{new Date(order.createdAt).toLocaleString()}</p>
                                </div>
                                <span className={`badge-status ${STATUS_COLORS[order.status] || 'bg-gray-700 text-gray-300'}`}>
                                    {STATUS_ICONS[order.status]} {order.status}
                                </span>
                            </div>
                            <div className="space-y-2 mb-4">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                        <span className="text-gray-300">{item.name} × {item.quantity}</span>
                                        <span className="text-gray-400">₹{item.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="border-t border-gray-800 pt-4 flex justify-between items-center">
                                <div className="text-sm text-gray-400">
                                    <span className="mr-3">📍 {order.deliveryAddress}</span>
                                    <span>💳 {order.paymentMethod}</span>
                                </div>
                                <span className="font-bold text-white">₹{order.totalAmount}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default OrderHistory
