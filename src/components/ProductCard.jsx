import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { Star, Clock, ShoppingCart } from 'lucide-react'

const ProductCard = ({ product }) => {
  const { getCategoryById } = useStore()
  const category = getCategoryById(product.categoryId)

  return (
    <div className="food-card group">
      {/* Image */}
      <div className="relative overflow-hidden">
        <div className="aspect-w-16 aspect-h-12 bg-gray-200 rounded-t-2xl">
          <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
            <span className="text-4xl text-primary-400">🍽️</span>
          </div>
        </div>
        
        {/* Category Badge */}
        {category && (
          <div className="absolute top-4 left-4">
            <span className="category-badge">
              {category.name}
            </span>
          </div>
        )}
        
        {/* Availability Badge */}
        <div className="absolute top-4 right-4">
          <span className={`availability-badge ${
            product.isAvailable ? 'availability-available' : 'availability-unavailable'
          }`}>
            {product.isAvailable ? 'Available' : 'Unavailable'}
          </span>
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <Link
            to={`/product/${product.id}`}
            className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
          >
            <button className="bg-white text-primary-600 p-3 rounded-full shadow-lg hover:bg-primary-50 transition-colors duration-200">
              <ShoppingCart className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200">
            {product.name}
          </h3>
          <div className="price-tag">
            ${product.price}
          </div>
        </div>
        
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>
        
        {/* Features */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-warm-400 fill-current" />
              <span>4.8</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>15 min</span>
            </div>
          </div>
          
          <Link
            to={`/product/${product.id}`}
            className="text-primary-600 hover:text-primary-700 font-medium text-sm group-hover:underline"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
