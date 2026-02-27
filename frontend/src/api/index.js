import axios from 'axios'

const api = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
})

// Attach token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// Handle 401 globally
api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            window.location.href = '/login'
        }
        return Promise.reject(err)
    }
)

// ── Auth ──────────────────────────────────────────────
export const register = (data) => api.post('/auth/register', data)
export const login = (data) => api.post('/auth/login', data)
export const getMe = () => api.get('/auth/me')

// ── Restaurants ───────────────────────────────────────
export const getRestaurants = () => api.get('/restaurants')
export const getRestaurant = (id) => api.get(`/restaurants/${id}`)
export const createRestaurant = (formData) =>
    api.post('/restaurants', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
export const updateRestaurant = (id, formData) =>
    api.put(`/restaurants/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
export const deleteRestaurant = (id) => api.delete(`/restaurants/${id}`)

// ── Food Items ────────────────────────────────────────
export const getFoodsByRestaurant = (restaurantId) => api.get(`/foods/${restaurantId}`)
export const createFoodItem = (restaurantId, formData) =>
    api.post(`/foods/${restaurantId}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
export const updateFoodItem = (id, formData) =>
    api.put(`/foods/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
export const deleteFoodItem = (id) => api.delete(`/foods/${id}`)

// ── Cart ──────────────────────────────────────────────
export const getCart = () => api.get('/cart')
export const addToCart = (data) => api.post('/cart/add', data)
export const removeFromCart = (foodId) => api.delete(`/cart/remove/${foodId}`)
export const clearCart = () => api.delete('/cart/clear')

// ── Orders ────────────────────────────────────────────
export const placeOrder = (data) => api.post('/orders', data)
export const getUserOrders = () => api.get('/orders/user')
export const getAllOrders = () => api.get('/orders/admin')
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status })

export default api
