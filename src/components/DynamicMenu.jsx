
import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { ChevronRight } from 'lucide-react'

const DynamicMenu = ({ onMouseEnter, onMouseLeave }) => {
  const { categories, getProductsByCategory } = useStore()

  return (
    <div 
      className="dropdown-menu"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Categories */}
      {categories
        .filter(cat => cat.isActive)
        .sort((a, b) => a.order - b.order)
        .map(category => {
          const products = getProductsByCategory(category.id)
          
          return (
            <div key={category.id} className="group">
              <div className="menu-item group-hover:bg-primary-50">
                <span className="flex-1">{category.name}</span>
                {products.length > 0 && (
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-primary-500" />
                )}
              </div>
              
              {/* Products submenu */}
              {products.length > 0 && (
                <div className="hidden group-hover:block absolute left-full top-0 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                  {products
                    .filter(product => product.isAvailable)
                    .map(product => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        className="menu-item hover:bg-primary-50 hover:text-primary-700"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-sm">{product.name}</div>
                          <div className="text-xs text-gray-500 truncate">
                            {product.description}
                          </div>
                        </div>
                        <div className="text-sm font-semibold text-primary-600">
                          ${product.price}
                        </div>
                      </Link>
                    ))}
                </div>
              )}
            </div>
          )
        })}
      
      {/* Static pages */}
      <div className="border-t border-gray-200 pt-2 mt-2">
        <Link to="/delivery" className="menu-item">
          <span>Delivery Info</span>
        </Link>
      </div>
    </div>
  )
}

export default DynamicMenu
