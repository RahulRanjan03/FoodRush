import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const AdminLogin = () => {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ email: '', password: '' })
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        const result = await login(form)
        setLoading(false)
        if (result.success) {
            if (result.user.role !== 'admin') {
                toast.error('Access denied. Admin only.')
                return
            }
            toast.success('Welcome, Admin!')
            navigate('/admin/dashboard')
        } else {
            toast.error(result.message)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
            <div className="w-full max-w-md">
                <div className="card p-8 border-brand-800">
                    <div className="text-center mb-8">
                        <span className="text-5xl">🔐</span>
                        <h1 className="text-3xl font-bold text-white mt-4">Admin Access</h1>
                        <p className="text-gray-400 mt-2">FoodRush Management Panel</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Admin Email</label>
                            <input
                                type="email"
                                required
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                placeholder="admin@foodrush.com"
                                className="input-field"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                            <input
                                type="password"
                                required
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                placeholder="••••••••"
                                className="input-field"
                            />
                        </div>
                        <button type="submit" disabled={loading} className="btn-primary w-full">
                            {loading ? 'Authenticating...' : 'Login as Admin'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AdminLogin
