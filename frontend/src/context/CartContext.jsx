import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getCart as getCartApi, addToCart as addToCartApi, removeFromCart as removeFromCartApi, clearCart as clearCartApi } from '../api'
import { useAuth } from './AuthContext'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
    const { isAuthenticated } = useAuth()
    const [cart, setCart] = useState({ items: [], totalAmount: 0 })
    const [cartLoading, setCartLoading] = useState(false)

    const fetchCart = useCallback(async () => {
        if (!isAuthenticated) return
        try {
            const res = await getCartApi()
            setCart(res.data)
        } catch {
            setCart({ items: [], totalAmount: 0 })
        }
    }, [isAuthenticated])

    useEffect(() => {
        fetchCart()
    }, [fetchCart])

    const addItem = async (foodId, quantity = 1) => {
        setCartLoading(true)
        try {
            const res = await addToCartApi({ foodId, quantity })
            setCart(res.data)
            return { success: true }
        } catch (err) {
            return { success: false, message: err.response?.data?.message }
        } finally {
            setCartLoading(false)
        }
    }

    const removeItem = async (foodId) => {
        setCartLoading(true)
        try {
            const res = await removeFromCartApi(foodId)
            setCart(res.data)
        } catch {
            /* ignore */
        } finally {
            setCartLoading(false)
        }
    }

    const updateQuantity = async (foodId, quantity) => {
        if (quantity <= 0) return removeItem(foodId)
        setCartLoading(true)
        try {
            const res = await addToCartApi({ foodId, quantity })
            setCart(res.data)
        } catch {
            /* ignore */
        } finally {
            setCartLoading(false)
        }
    }

    const emptyCart = async () => {
        try {
            await clearCartApi()
            setCart({ items: [], totalAmount: 0 })
        } catch {
            /* ignore */
        }
    }

    const cartCount = cart.items?.reduce((acc, i) => acc + i.quantity, 0) || 0

    return (
        <CartContext.Provider value={{ cart, cartLoading, fetchCart, addItem, removeItem, updateQuantity, emptyCart, cartCount }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const ctx = useContext(CartContext)
    if (!ctx) throw new Error('useCart must be used within CartProvider')
    return ctx
}
