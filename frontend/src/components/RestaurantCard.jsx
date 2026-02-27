import { Link } from 'react-router-dom'

const RestaurantCard = ({ restaurant }) => {
    return (
        <div className="card group cursor-pointer">
            <div className="relative overflow-hidden h-48">
                <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                {!restaurant.isActive && (
                    <span className="absolute top-3 right-3 bg-red-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                        Closed
                    </span>
                )}
                {restaurant.isActive && (
                    <span className="absolute top-3 right-3 bg-green-600/90 text-white text-xs px-2 py-1 rounded-full font-semibold">
                        Open
                    </span>
                )}
            </div>
            <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-1 truncate">{restaurant.name}</h3>
                <p className="text-gray-400 text-sm line-clamp-2 mb-3">{restaurant.description}</p>
                <p className="text-gray-500 text-xs mb-4 flex items-center gap-1">
                    <span>📍</span> {restaurant.address}
                </p>
                <Link
                    to={`/restaurant/${restaurant._id}`}
                    className="btn-primary w-full block text-center text-sm"
                >
                    View Menu
                </Link>
            </div>
        </div>
    )
}

export default RestaurantCard
