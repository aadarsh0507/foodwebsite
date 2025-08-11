import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const CategoryCard = ({ category }) => {
  return (
    <Link to={`/menu?category=${category.id}`} className="group">
      <div className="food-card text-center">
        {/* Image */}
        <div className="relative overflow-hidden">
          <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-t-2xl">
            <div className="w-full h-32 flex items-center justify-center">
              <span className="text-5xl">🍽️</span>
            </div>
          </div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              <div className="bg-white text-primary-600 p-2 rounded-full">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200 mb-3">
            {category.name}
          </h3>
          
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            {category.description}
          </p>
          
          <div className="text-primary-600 font-medium text-sm group-hover:underline">
            Explore {category.name} →
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CategoryCard
