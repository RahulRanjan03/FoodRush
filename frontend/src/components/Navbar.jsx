import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const Navbar = () => {
    const { user, isAuthenticated, isAdmin, logout } = useAuth()
    const { cartCount } = useCart()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <nav className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to={isAdmin ? '/admin/dashboard' : '/'} className="flex items-center gap-2">
                        <span className="text-2xl">🍔</span>
                        <span className="text-xl font-bold bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
                            FoodRush
                        </span>
                    </Link>

                    {/* Nav Links */}
                    <div className="flex items-center gap-4">
                        {isAdmin ? (
                            <>
                                <Link to="/admin/dashboard" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Dashboard</Link>
                                <Link to="/admin/restaurants" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Restaurants</Link>
                                <Link to="/admin/orders" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Orders</Link>
                            </>
                        ) : isAuthenticated ? (
                            <>
                                <Link to="/" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Home</Link>
                                <Link to="/orders" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Orders</Link>
                                <Link to="/cart" className="relative text-gray-300 hover:text-white transition-colors text-sm font-medium">
                                    <span>🛒 Cart</span>
                                    {cartCount > 0 && (
                                        <span className="absolute -top-2 -right-3 bg-brand-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link to="/" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Home</Link>
                            </>
                        )}

                        {/* Auth button */}
                        {isAuthenticated ? (
                            <div className="flex items-center gap-3 ml-2">
                                <span className="text-sm text-gray-400">Hi, {user?.name?.split(' ')[0]}</span>
                                <button onClick={handleLogout} className="bg-gray-800 hover:bg-gray-700 text-sm text-gray-200 px-4 py-2 rounded-lg border border-gray-700 transition-all">
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 ml-2">
                                <Link to="/login" className="bg-gray-800 hover:bg-gray-700 text-sm text-gray-200 px-4 py-2 rounded-lg border border-gray-700 transition-all">Login</Link>
                                <Link to="/register" className="btn-primary text-sm px-4 py-2">Sign Up</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
