import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// role: 'user' | 'admin'
const ProtectedRoute = ({ children, role = 'user' }) => {
    const { isAuthenticated, isAdmin } = useAuth()
    if (!isAuthenticated) return <Navigate to="/login" replace />
    if (role === 'admin' && !isAdmin) return <Navigate to="/" replace />
    return children
}

export default ProtectedRoute
