import { Link } from 'react-router-dom'
import { Clock, Star, Percent, Gift, Calendar } from 'lucide-react'

const Offers = () => {
  const offers = [
    {
      id: 1,
      title: 'Happy Hour Special',
      description: '50% off on all appetizers and beverages',
      discount: '50% OFF',
      validUntil: '2024-12-31',
      category: 'Daily',
      time: '3:00 PM - 6:00 PM',
      emoji: '🍹'
    },
    {
      id: 2,
      title: 'Weekend Brunch',
      description: 'Free dessert with any main course order',
      discount: 'FREE DESSERT',
      validUntil: '2024-12-31',
      category: 'Weekend',
      time: '10:00 AM - 2:00 PM',
      emoji: '🍳'
    },
    {
      id: 3,
      title: 'Student Discount',
      description: '20% off for students with valid ID',
      discount: '20% OFF',
      validUntil: '2024-12-31',
      category: 'Student',
      time: 'All Day',
      emoji: '🎓'
    },
    {
      id: 4,
      title: 'Birthday Special',
      description: 'Complimentary birthday dessert and drink',
      discount: 'FREE',
      validUntil: '2024-12-31',
      category: 'Birthday',
      time: 'All Day',
      emoji: '🎂'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Special Offers
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Discover amazing deals and promotions that make dining at Gourmet Haven 
              even more delightful and affordable.
            </p>
          </div>
        </div>
      </section>

      {/* Current Offers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Current Promotions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Take advantage of these limited-time offers and save on your favorite dishes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {offers.map(offer => (
              <div key={offer.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{offer.emoji}</div>
                    <div className="text-right">
                      <span className="inline-block bg-primary-100 text-primary-800 text-xs font-semibold px-3 py-1 rounded-full mb-2">
                        {offer.category}
                      </span>
                      <div className="text-2xl font-bold text-primary-600">
                        {offer.discount}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-3">
                    {offer.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {offer.description}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-primary-500" />
                      <span>{offer.time}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-primary-500" />
                      <span>Valid until {new Date(offer.validUntil).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <Link
                    to="/menu"
                    className="btn-primary w-full text-center"
                  >
                    View Menu & Order
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loyalty Program */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                  Gourmet Rewards Program
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Join our loyalty program and earn points with every visit. 
                  Redeem points for exclusive discounts, free dishes, and special perks.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-primary-600" />
                    </div>
                    <span className="text-gray-700">Earn 1 point for every $1 spent</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-primary-600" />
                    </div>
                    <span className="text-gray-700">100 points = $5 off your next visit</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center">
                      <Star className="w-4 h-4 text-primary-600" />
                    </div>
                    <span className="text-gray-700">Birthday month bonus: 2x points</span>
                  </div>
                </div>
                
                <button className="btn-primary">
                  Join Rewards Program
                </button>
              </div>
              
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Gift className="w-16 h-16 text-primary-600" />
                </div>
                <h3 className="text-2xl font-display font-bold text-primary-800 mb-4">
                  Start Earning Today
                </h3>
                <p className="text-primary-700">
                  Sign up now and get 100 bonus points instantly!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Specials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Seasonal Specials
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Celebrate the seasons with our specially curated menus and limited-time dishes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                season: 'Spring',
                description: 'Fresh seasonal vegetables and light, refreshing dishes',
                emoji: '🌸',
                color: 'from-pink-100 to-pink-200'
              },
              {
                season: 'Summer',
                description: 'Grilled specialties and cool, refreshing beverages',
                emoji: '☀️',
                color: 'from-yellow-100 to-yellow-200'
              },
              {
                season: 'Autumn',
                description: 'Warm, comforting dishes with rich, earthy flavors',
                emoji: '🍂',
                color: 'from-orange-100 to-orange-200'
              }
            ].map((season, index) => (
              <div key={index} className="text-center">
                <div className={`w-24 h-24 bg-gradient-to-br ${season.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <span className="text-4xl">{season.emoji}</span>
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">
                  {season.season} Menu
                </h3>
                <p className="text-gray-600 mb-4">
                  {season.description}
                </p>
                <Link
                  to="/menu"
                  className="text-primary-600 hover:text-primary-700 font-medium hover:underline"
                >
                  View {season.season} Specials →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Ready to Save?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Don't miss out on these amazing offers. Visit us today and enjoy 
            exceptional dining at unbeatable prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn-secondary text-lg px-8 py-4">
              View Full Menu
            </Link>
            <Link to="/contact" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-600">
              Make Reservation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Offers
