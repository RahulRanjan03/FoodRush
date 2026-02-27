import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

// User pages
import Home from './pages/user/Home'
import Login from './pages/user/Login'
import Register from './pages/user/Register'
import RestaurantMenu from './pages/user/RestaurantMenu'
import Cart from './pages/user/Cart'
import Checkout from './pages/user/Checkout'
import OrderHistory from './pages/user/OrderHistory'

// Admin pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminRestaurants from './pages/admin/AdminRestaurants'
import AdminFoods from './pages/admin/AdminFoods'
import AdminOrders from './pages/admin/AdminOrders'

function App() {
    return (
        <>
            <Toaster
                position="top-right"
                toastOptions={{
                    style: { background: '#1f2937', color: '#f9fafb', border: '1px solid #374151' },
                    success: { iconTheme: { primary: '#f97316', secondary: '#fff' } },
                }}
            />
            <Navbar />
            <main className="min-h-screen">
                <Routes>
                    {/* Public User Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/restaurant/:id" element={<RestaurantMenu />} />

                    {/* Protected User Routes */}
                    <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                    <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                    <Route path="/orders" element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />

                    {/* Admin Routes */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
                    <Route path="/admin/restaurants" element={<ProtectedRoute role="admin"><AdminRestaurants /></ProtectedRoute>} />
                    <Route path="/admin/restaurants/:restaurantId/foods" element={<ProtectedRoute role="admin"><AdminFoods /></ProtectedRoute>} />
                    <Route path="/admin/orders" element={<ProtectedRoute role="admin"><AdminOrders /></ProtectedRoute>} />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </>
    )
}

export default App
