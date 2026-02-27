import { useState, useEffect } from 'react'
import { getAllOrders, updateOrderStatus } from '../../api'
import toast from 'react-hot-toast'

const STATUSES = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']

const STATUS_COLORS = {
    Pending: 'bg-yellow-500/20 text-yellow-400',
    Preparing: 'bg-blue-500/20 text-blue-400',
    'Out for Delivery': 'bg-purple-500/20 text-purple-400',
    Delivered: 'bg-green-500/20 text-green-400',
    Cancelled: 'bg-red-500/20 text-red-400',
}

const AdminOrders = () => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [filterStatus, setFilterStatus] = useState('All')
    const [updatingId, setUpdatingId] = useState(null)

    const fetchOrders = async () => {
        try {
            const res = await getAllOrders()
            setOrders(res.data)
        } catch {
            toast.error('Failed to load orders')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { fetchOrders() }, [])

    const handleStatusChange = async (orderId, newStatus) => {
        setUpdatingId(orderId)
        try {
            const res = await updateOrderStatus(orderId, newStatus)
            setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, status: res.data.status } : o)))
            toast.success(`Status updated to "${newStatus}"`)
        } catch {
            toast.error('Failed to update status')
        } finally {
            setUpdatingId(null)
        }
    }

    const filtered = filterStatus === 'All' ? orders : orders.filter((o) => o.status === filterStatus)

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-500" />
        </div>
    )

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-8">
                <h1 className="section-title">Orders Management</h1>
                <p className="text-gray-400">{orders.length} total orders</p>
            </div>

            {/* Status Filter */}
            <div className="flex gap-2 flex-wrap mb-8">
                {['All', ...STATUSES].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filterStatus === status
                                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            }`}
                    >
                        {status} {status !== 'All' && `(${orders.filter((o) => o.status === status).length})`}
                    </button>
                ))}
            </div>

            {/* Orders Table */}
            <div className="space-y-4">
                {filtered.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">No orders with this status.</div>
                ) : (
                    filtered.map((order) => (
                        <div key={order._id} className="card p-5">
                            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                <div>
                                    <p className="text-xs text-gray-500 font-mono">#{order._id.slice(-10).toUpperCase()}</p>
                                    <p className="text-sm font-semibold text-white">{order.userId?.name || 'N/A'}</p>
                                    <p className="text-xs text-gray-400">{order.userId?.email}</p>
                                    <p className="text-xs text-gray-500 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`badge-status ${STATUS_COLORS[order.status] || ''}`}>
                                        {order.status}
                                    </span>
                                    <select
                                        value={order.status}
                                        disabled={updatingId === order._id}
                                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                        className="bg-gray-700 border border-gray-600 text-gray-200 text-sm rounded-lg px-3 py-2 focus:ring-2 focus:ring-brand-500 cursor-pointer"
                                    >
                                        {STATUSES.map((s) => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Items</p>
                                    <div className="space-y-1">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex justify-between text-sm">
                                                <span className="text-gray-300">{item.name} × {item.quantity}</span>
                                                <span className="text-gray-400">₹{item.price * item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Delivery Address</p>
                                        <p className="text-sm text-gray-300">{order.deliveryAddress}</p>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-gray-500">{order.paymentMethod}</span>
                                        <span className="font-bold text-white text-lg">₹{order.totalAmount}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default AdminOrders
