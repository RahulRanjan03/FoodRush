import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
    getRestaurant,
    getFoodsByRestaurant,
    createFoodItem,
    updateFoodItem,
    deleteFoodItem,
} from '../../api'
import toast from 'react-hot-toast'

const EMPTY = { name: '', price: '', category: '', isAvailable: true }

const AdminFoods = () => {
    const { restaurantId } = useParams()
    const [restaurant, setRestaurant] = useState(null)
    const [foods, setFoods] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editTarget, setEditTarget] = useState(null)
    const [form, setForm] = useState(EMPTY)
    const [imageFile, setImageFile] = useState(null)
    const [submitting, setSubmitting] = useState(false)

    const load = async () => {
        try {
            const [rRes, fRes] = await Promise.all([
                getRestaurant(restaurantId),
                getFoodsByRestaurant(restaurantId),
            ])
            setRestaurant(rRes.data)
            setFoods(fRes.data)
        } catch {
            toast.error('Failed to load data')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, [restaurantId])

    const openCreate = () => {
        setEditTarget(null)
        setForm(EMPTY)
        setImageFile(null)
        setShowForm(true)
    }

    const openEdit = (f) => {
        setEditTarget(f)
        setForm({ name: f.name, price: f.price, category: f.category, isAvailable: f.isAvailable })
        setImageFile(null)
        setShowForm(true)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!editTarget && !imageFile) {
            toast.error('Please select an image')
            return
        }
        const fd = new FormData()
        fd.append('name', form.name)
        fd.append('price', form.price)
        fd.append('category', form.category)
        fd.append('isAvailable', form.isAvailable)
        if (imageFile) fd.append('image', imageFile)

        setSubmitting(true)
        try {
            if (editTarget) {
                await updateFoodItem(editTarget._id, fd)
                toast.success('Food item updated!')
            } else {
                await createFoodItem(restaurantId, fd)
                toast.success('Food item created!')
            }
            setShowForm(false)
            load()
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error saving food item')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Delete "${name}"?`)) return
        try {
            await deleteFoodItem(id)
            toast.success('Deleted!')
            load()
        } catch {
            toast.error('Delete failed')
        }
    }

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-500" />
        </div>
    )

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <Link to="/admin/restaurants" className="text-brand-400 text-sm hover:text-brand-300 mb-2 block">← Back to Restaurants</Link>
                    <h1 className="section-title">Menu: {restaurant?.name}</h1>
                    <p className="text-gray-400">{foods.length} food items</p>
                </div>
                <button onClick={openCreate} className="btn-primary">+ Add Food Item</button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold text-white mb-6">
                            {editTarget ? 'Edit Food Item' : 'Add Food Item'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                                <input
                                    required
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    placeholder="e.g. Margherita Pizza"
                                    className="input-field"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Price (₹)</label>
                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        value={form.price}
                                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                                        placeholder="199"
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                                    <input
                                        required
                                        value={form.category}
                                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                                        placeholder="e.g. Pizza, Burgers"
                                        className="input-field"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Image {editTarget && '(leave blank to keep current)'}
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setImageFile(e.target.files[0])}
                                    className="input-field file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-brand-600 file:text-white"
                                />
                            </div>
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="isAvailable"
                                    checked={form.isAvailable}
                                    onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
                                    className="accent-brand-500 w-4 h-4"
                                />
                                <label htmlFor="isAvailable" className="text-sm text-gray-300">Available to order</label>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="submit" disabled={submitting} className="btn-primary flex-1">
                                    {submitting ? 'Saving...' : editTarget ? 'Update' : 'Create'}
                                </button>
                                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Food Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {foods.map((food) => (
                    <div key={food._id} className="card">
                        <div className="relative h-40 overflow-hidden">
                            <img
                                src={food.image}
                                alt={food.name}
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' }}
                            />
                            <span className="absolute top-2 left-2 bg-gray-900/80 text-brand-400 text-xs px-2.5 py-1 rounded-full font-medium">
                                {food.category}
                            </span>
                            <span className={`absolute top-2 right-2 badge-status ${food.isAvailable ? 'bg-green-600/90 text-white' : 'bg-red-600/90 text-white'}`}>
                                {food.isAvailable ? '✓' : '✗'}
                            </span>
                        </div>
                        <div className="p-4">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-bold text-white truncate">{food.name}</h3>
                                <span className="text-brand-400 font-bold ml-2 shrink-0">₹{food.price}</span>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => openEdit(food)} className="btn-secondary text-sm py-2 flex-1">Edit</button>
                                <button onClick={() => handleDelete(food._id, food.name)} className="btn-danger text-sm py-2 px-3">🗑</button>
                            </div>
                        </div>
                    </div>
                ))}
                {foods.length === 0 && (
                    <div className="col-span-4 text-center py-20 text-gray-500">
                        <p>No food items yet. Click "+ Add Food Item" to create one.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default AdminFoods
