import { createContext, useContext, useState, useEffect } from 'react'
import { login as loginApi, register as registerApi } from '../api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('user')) || null
        } catch {
            return null
        }
    })
    const [token, setToken] = useState(() => localStorage.getItem('token') || null)
    const [loading, setLoading] = useState(false)

    const saveAuth = (token, user) => {
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(user))
        setToken(token)
        setUser(user)
    }

    const login = async (credentials) => {
        setLoading(true)
        try {
            const res = await loginApi(credentials)
            saveAuth(res.data.token, res.data.user)
            return { success: true, user: res.data.user }
        } catch (err) {
            return { success: false, message: err.response?.data?.message || 'Login failed' }
        } finally {
            setLoading(false)
        }
    }

    const register = async (data) => {
        setLoading(true)
        try {
            const res = await registerApi(data)
            saveAuth(res.data.token, res.data.user)
            return { success: true, user: res.data.user }
        } catch (err) {
            return { success: false, message: err.response?.data?.message || 'Registration failed' }
        } finally {
            setLoading(false)
        }
    }

    const logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setToken(null)
        setUser(null)
    }

    const isAdmin = user?.role === 'admin'
    const isAuthenticated = !!token

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAdmin, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
