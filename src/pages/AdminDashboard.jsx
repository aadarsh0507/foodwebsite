import { useStore } from '../store/useStore'
import { Link } from 'react-router-dom'
import { 
  Users, 
  Package, 
  TrendingUp, 
  DollarSign, 
  Plus, 
  Edit, 
  Settings,
  BarChart3,
  Calendar,
  Clock,
  Star
} from 'lucide-react'

const AdminDashboard = () => {
  const { categories, products, user } = useStore()
  
  const totalCategories = categories.length
  const totalProducts = products.length
  const availableProducts = products.filter(p => p.isAvailable).length
  const featuredProducts = products.filter(p => p.isFeatured).length

  const stats = [
    {
      title: 'Total Categories',
      value: totalCategories,
      icon: Package,
      color: 'bg-blue-500',
      change: '+2 this month'
    },
    {
      title: 'Total Products',
      value: totalProducts,
      icon: Package,
      color: 'bg-green-500',
      change: '+5 this month'
    },
    {
      title: 'Available Products',
      value: availableProducts,
      icon: TrendingUp,
      color: 'bg-purple-500',
      change: '95% availability'
    },
    {
      title: 'Featured Products',
      value: featuredProducts,
      icon: Star,
      color: 'bg-yellow-500',
      change: 'Highlighted items'
    }
  ]

  const quickActions = [
    {
      title: 'Add Category',
      description: 'Create a new food category',
      icon: Plus,
      color: 'bg-primary-500',
      link: '/admin/categories',
      action: 'add'
    },
    {
      title: 'Add Product',
      description: 'Add a new dish to the menu',
      icon: Plus,
      color: 'bg-secondary-500',
      link: '/admin/products',
      action: 'add'
    },
    {
      title: 'Edit Categories',
      description: 'Manage existing categories',
      icon: Edit,
      color: 'bg-accent-500',
      link: '/admin/categories',
      action: 'edit'
    },
    {
      title: 'Edit Products',
      description: 'Update product information',
      icon: Edit,
      color: 'bg-warm-500',
      link: '/admin/products',
      action: 'edit'
    }
  ]

  const recentProducts = products.slice(0, 5)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-display font-bold text-gray-900">
                Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Welcome back, {user?.name || 'Administrator'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="btn-outline">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200 group"
              >
                <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {action.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {action.description}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Products */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold text-gray-900">
                Recent Products
              </h2>
              <Link
                to="/admin/products"
                className="text-primary-600 hover:text-primary-700 text-sm font-medium hover:underline"
              >
                View All
              </Link>
            </div>
            
            <div className="space-y-4">
              {recentProducts.map(product => (
                <div key={product.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center">
                    <span className="text-lg">🍽️</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{product.name}</h4>
                    <p className="text-sm text-gray-600">${product.price}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      product.isAvailable 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-display font-bold text-gray-900 mb-6">
              Quick Insights
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Menu Performance</p>
                    <p className="text-sm text-gray-600">Top categories</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">87%</p>
                  <p className="text-sm text-green-600">+5% this week</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Preparation Time</p>
                    <p className="text-sm text-gray-600">Average: 18 min</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">18m</p>
                  <p className="text-sm text-green-600">-2m this month</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Customer Rating</p>
                    <p className="text-sm text-gray-600">Overall satisfaction</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-purple-600">4.8</p>
                  <p className="text-sm text-green-600">+0.2 this month</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-display font-bold text-gray-900 mb-6">
            Recent Activity
          </h2>
          
          <div className="space-y-4">
            {[
              { action: 'Product added', item: 'Grilled Salmon', time: '2 hours ago', type: 'add' },
              { action: 'Category updated', item: 'Starters', time: '4 hours ago', type: 'edit' },
              { action: 'Product status changed', item: 'Tiramisu', time: '6 hours ago', type: 'status' },
              { action: 'New category created', item: 'Beverages', time: '1 day ago', type: 'add' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.type === 'add' ? 'bg-green-100' :
                  activity.type === 'edit' ? 'bg-blue-100' :
                  'bg-yellow-100'
                }`}>
                  <span className="text-xs font-medium">
                    {activity.type === 'add' ? '+' : activity.type === 'edit' ? '✏️' : '🔄'}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{activity.action}</span>: {activity.item}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
