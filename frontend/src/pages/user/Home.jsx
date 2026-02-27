import { useState, useEffect } from 'react'
import { getRestaurants } from '../../api'
import RestaurantCard from '../../components/RestaurantCard'

const Home = () => {
    const [restaurants, setRestaurants] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const res = await getRestaurants()
                setRestaurants(res.data)
            } catch (err) {
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchRestaurants()
    }, [])

    const filtered = restaurants.filter((r) =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.address.toLowerCase().includes(search.toLowerCase())
    )

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-500" />
        </div>
    )

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Hero */}
            <div className="text-center mb-12">
                <h1 className="text-5xl font-black text-white mb-4">
                    Hungry? <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">We've got you.</span>
                </h1>
                <p className="text-gray-400 text-lg mb-8">Order from your favourite restaurants, delivered fast 🚀</p>
                <div className="max-w-xl mx-auto">
                    <input
                        type="text"
                        placeholder="Search restaurants or locations..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input-field text-lg"
                    />
                </div>
            </div>

            {/* Count */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                    {search ? `Results for "${search}"` : 'All Restaurants'}
                </h2>
                <span className="text-gray-400 text-sm">{filtered.length} restaurants</span>
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                    <p className="text-4xl mb-4">🍽️</p>
                    <p className="text-lg">No restaurants found.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filtered.map((r) => (
                        <RestaurantCard key={r._id} restaurant={r} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default Home
