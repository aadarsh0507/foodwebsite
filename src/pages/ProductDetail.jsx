import { useParams, Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { ArrowLeft, Star, Clock, Users, ShoppingCart, Heart, Share2 } from 'lucide-react'
import { useState } from 'react'

const ProductDetail = () => {
  const { id } = useParams()
  const { getProductById, getCategoryById } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  
  const product = getProductById(id)
  const category = product ? getCategoryById(product.categoryId) : null

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <Link to="/menu" className="btn-primary">
            Back to Menu
          </Link>
        </div>
      </div>
    )
  }

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
  }

  const handleAddToCart = () => {
    // Placeholder for cart functionality
    console.log(`Added ${quantity} ${product.name} to cart`)
  }

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary-600">Home</Link>
            <span>/</span>
            <Link to="/menu" className="hover:text-primary-600">Menu</Link>
            {category && (
              <>
                <span>/</span>
                <Link to={`/menu?category=${category.id}`} className="hover:text-primary-600">
                  {category.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-6">
            <div className="relative">
              <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl overflow-hidden">
                <div className="w-full h-96 flex items-center justify-center">
                  <span className="text-8xl">🍽️</span>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex space-x-2">
                <button
                  onClick={toggleFavorite}
                  className={`p-3 rounded-full shadow-lg transition-all duration-200 ${
                    isFavorite 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white text-gray-600 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button className="p-3 bg-white text-gray-600 rounded-full shadow-lg hover:text-primary-600 transition-colors duration-200">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="flex space-x-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-primary-300 transition-all duration-200">
                  <span className="text-2xl">🍽️</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center space-x-3 mb-3">
                {category && (
                  <span className="category-badge">
                    {category.name}
                  </span>
                )}
                <span className={`availability-badge ${
                  product.isAvailable ? 'availability-available' : 'availability-unavailable'
                }`}>
                  {product.isAvailable ? 'Available' : 'Unavailable'}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-warm-400 fill-current" />
                  <span>4.8 (24 reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>15-20 min</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>2-4 people</span>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="price-tag text-4xl">
                ${product.price}
              </div>
              <div className="text-sm text-gray-500">
                Per serving
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Ingredients */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Key Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {['Fresh herbs', 'Premium olive oil', 'Local produce', 'Artisan bread'].map((ingredient, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            {product.isAvailable && (
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <label className="text-sm font-medium text-gray-700">Quantity:</label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => handleQuantityChange(quantity - 1)}
                      className="p-2 hover:bg-gray-50 transition-colors duration-200"
                      disabled={quantity <= 1}
                    >
                      <span className="text-lg">-</span>
                    </button>
                    <span className="px-4 py-2 text-lg font-medium min-w-[3rem] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(quantity + 1)}
                      className="p-2 hover:bg-gray-50 transition-colors duration-200"
                      disabled={quantity >= 10}
                    >
                      <span className="text-lg">+</span>
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  className="w-full btn-primary text-lg py-4 flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart - ${(product.price * quantity).toFixed(2)}</span>
                </button>
              </div>
            )}

            {/* Additional Info */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Preparation Time:</span>
                  <span className="ml-2 text-gray-900">15-20 minutes</span>
                </div>
                <div>
                  <span className="text-gray-500">Spice Level:</span>
                  <span className="ml-2 text-gray-900">Mild</span>
                </div>
                <div>
                  <span className="text-gray-500">Dietary:</span>
                  <span className="ml-2 text-gray-900">Vegetarian</span>
                </div>
                <div>
                  <span className="text-gray-500">Allergens:</span>
                  <span className="ml-2 text-gray-900">Contains gluten</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-8 text-center">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Placeholder for related products */}
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg p-4 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🍽️</span>
                </div>
                <h3 className="font-medium text-gray-900 mb-1">Related Dish {i}</h3>
                <p className="text-sm text-gray-600">$12.99</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
