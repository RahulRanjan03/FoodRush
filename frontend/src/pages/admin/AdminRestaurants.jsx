import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    getRestaurants,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant,
} from '../../api'
import toast from 'react-hot-toast'

const EMPTY = { name: '', description: '', address: '', isActive: true }

const AdminRestaurants = () => {
    const [restaurants, setRestaurants] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editTarget, setEditTarget] = useState(null)
    const [form, setForm] = useState(EMPTY)
    const [imageFile, setImageFile] = useState(null)
    const [submitting, setSubmitting] = useState(false)

    const fetchRestaurants = async () => {
        try {
            const res = await getRestaurants()
            setRestaurants(res.data)
        } catch {
            toast.error('Failed to load restaurants')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { fetchRestaurants() }, [])

    const openCreate = () => {
        setEditTarget(null)
        setForm(EMPTY)
        setImageFile(null)
        setShowForm(true)
    }

    const openEdit = (r) => {
        setEditTarget(r)
        setForm({ name: r.name, description: r.description, address: r.address, isActive: r.isActive })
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
        fd.append('description', form.description)
        fd.append('address', form.address)
        fd.append('isActive', form.isActive)
        if (imageFile) fd.append('image', imageFile)

        setSubmitting(true)
        try {
            if (editTarget) {
                await updateRestaurant(editTarget._id, fd)
                toast.success('Restaurant updated!')
            } else {
                await createRestaurant(fd)
                toast.success('Restaurant created!')
            }
            setShowForm(false)
            fetchRestaurants()
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error saving restaurant')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Delete "${name}"?`)) return
        try {
            await deleteRestaurant(id)
            toast.success('Deleted!')
            fetchRestaurants()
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
                    <h1 className="section-title">Restaurants</h1>
                    <p className="text-gray-400">{restaurants.length} restaurants</p>
                </div>
                <button onClick={openCreate} className="btn-primary">+ Add Restaurant</button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold text-white mb-6">
                            {editTarget ? 'Edit Restaurant' : 'Add Restaurant'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                                <input
                                    required
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    placeholder="Restaurant name"
                                    className="input-field"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                                <textarea
                                    required
                                    rows={3}
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                    placeholder="Brief description"
                                    className="input-field resize-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Address</label>
                                <input
                                    required
                                    value={form.address}
                                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                                    placeholder="Full address"
                                    className="input-field"
                                />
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
                                    id="isActive"
                                    checked={form.isActive}
                                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                                    className="accent-brand-500 w-4 h-4"
                                />
                                <label htmlFor="isActive" className="text-sm text-gray-300">Active (visible to users)</label>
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

            {/* List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurants.map((r) => (
                    <div key={r._id} className="card">
                        <div className="relative h-40 overflow-hidden">
                            <img
                                src={r.image}
                                alt={r.name}
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400' }}
                            />
                            <span className={`absolute top-2 right-2 badge-status ${r.isActive ? 'bg-green-600/90 text-white' : 'bg-red-600/90 text-white'}`}>
                                {r.isActive ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold text-white mb-1">{r.name}</h3>
                            <p className="text-gray-400 text-sm line-clamp-2 mb-3">{r.description}</p>
                            <div className="flex gap-2">
                                <button onClick={() => openEdit(r)} className="btn-secondary text-sm py-2 flex-1">Edit</button>
                                <Link to={`/admin/restaurants/${r._id}/foods`} className="btn-primary text-sm py-2 flex-1 text-center">Foods</Link>
                                <button onClick={() => handleDelete(r._id, r.name)} className="btn-danger text-sm py-2 px-3">🗑</button>
                            </div>
                        </div>
                    </div>
                ))}
                {restaurants.length === 0 && (
                    <div className="col-span-3 text-center py-20 text-gray-500">
                        <p>No restaurants yet. Click "+ Add Restaurant" to create one.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default AdminRestaurants
