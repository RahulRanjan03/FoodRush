import { useState, useEffect } from 'react'
import { getRestaurants, getAllOrders } from '../../api'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {
    const [stats, setStats] = useState({ restaurants: 0, orders: 0, revenue: 0, pending: 0 })
    const [recentOrders, setRecentOrders] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const load = async () => {
            try {
                const [rRes, oRes] = await Promise.all([getRestaurants(), getAllOrders()])
                const orders = oRes.data
                const revenue = orders
                    .filter((o) => o.status !== 'Cancelled')
                    .reduce((acc, o) => acc + o.totalAmount, 0)
                const pending = orders.filter((o) => o.status === 'Pending').length
                setStats({ restaurants: rRes.data.length, orders: orders.length, revenue, pending })
                setRecentOrders(orders.slice(0, 5))
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])

    const statCards = [
        { label: 'Restaurants', value: stats.restaurants, icon: '🏪', color: 'from-blue-600 to-blue-700' },
        { label: 'Total Orders', value: stats.orders, icon: '📦', color: 'from-purple-600 to-purple-700' },
        { label: 'Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: '💰', color: 'from-green-600 to-green-700' },
        { label: 'Pending Orders', value: stats.pending, icon: '⏳', color: 'from-brand-600 to-brand-700' },
    ]

    const STATUS_COLORS = {
        Pending: 'bg-yellow-500/20 text-yellow-400',
        Preparing: 'bg-blue-500/20 text-blue-400',
        'Out for Delivery': 'bg-purple-500/20 text-purple-400',
        Delivered: 'bg-green-500/20 text-green-400',
        Cancelled: 'bg-red-500/20 text-red-400',
    }

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-500" />
        </div>
    )

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-8">
                <h1 className="section-title">Admin Dashboard</h1>
                <p className="text-gray-400">Overview of your FoodRush platform</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {statCards.map((s) => (
                    <div key={s.label} className={`bg-gradient-to-br ${s.color} rounded-2xl p-6 text-white`}>
                        <div className="text-3xl mb-2">{s.icon}</div>
                        <div className="text-2xl font-black">{s.value}</div>
                        <div className="text-sm opacity-80 mt-1">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                <Link to="/admin/restaurants" className="card p-5 flex items-center gap-4 hover:border-brand-500/50 transition-all group">
                    <span className="text-3xl">🏪</span>
                    <div>
                        <p className="font-bold text-white group-hover:text-brand-400 transition-colors">Manage Restaurants</p>
                        <p className="text-sm text-gray-400">Add, edit, delete restaurants</p>
                    </div>
                </Link>
                <Link to="/admin/orders" className="card p-5 flex items-center gap-4 hover:border-brand-500/50 transition-all group">
                    <span className="text-3xl">📋</span>
                    <div>
                        <p className="font-bold text-white group-hover:text-brand-400 transition-colors">Manage Orders</p>
                        <p className="text-sm text-gray-400">Update order statuses</p>
                    </div>
                </Link>
                <div className="card p-5 flex items-center gap-4 opacity-60">
                    <span className="text-3xl">📊</span>
                    <div>
                        <p className="font-bold text-white">Analytics</p>
                        <p className="text-sm text-gray-400">Coming soon</p>
                    </div>
                </div>
            </div>

            {/* Recent Orders */}
            <div>
                <h2 className="text-xl font-bold text-white mb-4">Recent Orders</h2>
                <div className="card overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-800/50 text-gray-400 text-sm">
                            <tr>
                                <th className="text-left px-4 py-3">Order ID</th>
                                <th className="text-left px-4 py-3">Customer</th>
                                <th className="text-left px-4 py-3">Amount</th>
                                <th className="text-left px-4 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {recentOrders.map((order) => (
                                <tr key={order._id} className="hover:bg-gray-800/30 transition-colors">
                                    <td className="px-4 py-3 text-sm text-gray-400 font-mono">#{order._id.slice(-8).toUpperCase()}</td>
                                    <td className="px-4 py-3 text-sm text-gray-300">{order.userId?.name || 'N/A'}</td>
                                    <td className="px-4 py-3 text-sm font-semibold text-white">₹{order.totalAmount}</td>
                                    <td className="px-4 py-3">
                                        <span className={`badge-status ${STATUS_COLORS[order.status] || ''}`}>{order.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard
