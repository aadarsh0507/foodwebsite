import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { ArrowRight, Star, Clock, Users, Award } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import CategoryCard from '../components/CategoryCard'

const Home = () => {
  const { categories, products } = useStore()
  
  const featuredProducts = products.filter(product => product.isFeatured)
  const activeCategories = categories.filter(cat => cat.isActive).slice(0, 4)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center lg:text-left lg:max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-shadow">
              Experience Culinary
              <span className="block text-warm-300">Excellence</span>
            </h1>
            <p className="mt-6 text-xl text-gray-100 leading-relaxed">
              Discover our carefully curated menu featuring the finest ingredients, 
              innovative techniques, and unforgettable flavors that will transport 
              your taste buds to new heights.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/menu" className="btn-secondary text-lg px-8 py-4">
                Explore Menu
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/contact" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-600">
                Make Reservation
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 right-10 hidden lg:block animate-bounce-gentle">
          <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full backdrop-blur"></div>
        </div>
        <div className="absolute bottom-20 right-32 hidden lg:block animate-bounce-gentle" style={{ animationDelay: '1s' }}>
          <div className="w-16 h-16 bg-warm-300 bg-opacity-30 rounded-full backdrop-blur"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Premium Quality</h3>
              <p className="text-gray-600 text-sm">Only the finest ingredients make it to your plate</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-secondary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fresh Daily</h3>
              <p className="text-gray-600 text-sm">Every dish is prepared fresh for your enjoyment</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Expert Chefs</h3>
              <p className="text-gray-600 text-sm">Culinary masters with years of experience</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-warm-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-warm-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Award Winning</h3>
              <p className="text-gray-600 text-sm">Recognized for excellence in dining</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Featured Dishes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our most popular and chef-recommended dishes, 
              each crafted with passion and the finest ingredients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/menu" className="btn-primary text-lg px-8 py-4">
              View Full Menu
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Explore Our Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From starters to desserts, explore our diverse menu categories 
              and find your perfect culinary experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {activeCategories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Ready to Experience Excellence?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join us for an unforgettable dining experience. 
            Reserve your table today and discover why Gourmet Haven is the talk of the town.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-secondary text-lg px-8 py-4">
              Make Reservation
            </Link>
            <Link to="/menu" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-600">
              View Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
