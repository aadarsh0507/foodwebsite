import { Link } from 'react-router-dom'
import { Clock, MapPin, Phone, Truck, CreditCard, Shield, Star } from 'lucide-react'

const Delivery = () => {
  const deliveryAreas = [
    {
      area: 'Downtown',
      deliveryTime: '20-30 min',
      deliveryFee: '$2.99',
      minOrder: '$15.00'
    },
    {
      area: 'Midtown',
      deliveryTime: '25-35 min',
      deliveryFee: '$3.99',
      minOrder: '$20.00'
    },
    {
      area: 'Uptown',
      deliveryTime: '30-45 min',
      deliveryFee: '$4.99',
      minOrder: '$25.00'
    },
    {
      area: 'Suburbs',
      deliveryTime: '45-60 min',
      deliveryFee: '$5.99',
      minOrder: '$30.00'
    }
  ]

  const deliveryFeatures = [
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Hot food delivered to your door in under 45 minutes'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Contactless delivery with tamper-evident packaging'
    },
    {
      icon: Truck,
      title: 'Real-time Tracking',
      description: 'Track your order from kitchen to doorstep'
    },
    {
      icon: CreditCard,
      title: 'Easy Payment',
      description: 'Pay online or with cash upon delivery'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-500 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Delivery & Takeout
            </h1>
            <p className="text-xl text-secondary-100 max-w-2xl mx-auto">
              Enjoy our delicious food in the comfort of your home or office. 
              Fast, reliable delivery and convenient takeout options available.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Getting your favorite food delivered is simple and convenient
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Choose Your Food',
                description: 'Browse our menu and select your favorite dishes',
                emoji: '🍽️'
              },
              {
                step: '2',
                title: 'Place Your Order',
                description: 'Add items to cart and complete your order online',
                emoji: '📱'
              },
              {
                step: '3',
                title: 'Track Delivery',
                description: 'Follow your order in real-time as it makes its way to you',
                emoji: '🚚'
              },
              {
                step: '4',
                title: 'Enjoy Your Meal',
                description: 'Receive hot, fresh food at your doorstep',
                emoji: '🎉'
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                  <span className="text-3xl">{step.emoji}</span>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Areas */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Delivery Areas & Fees
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Check if we deliver to your area and see our delivery fees
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliveryAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow duration-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {area.area}
                </h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Time:</span>
                    <span className="font-medium">{area.deliveryTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Fee:</span>
                    <span className="font-medium text-secondary-600">{area.deliveryFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Min Order:</span>
                    <span className="font-medium">{area.minOrder}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Available
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Why Choose Our Delivery?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We go the extra mile to ensure your food arrives hot, fresh, and delicious
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {deliveryFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-secondary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ordering Options */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                Multiple Ordering Options
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Choose the way that works best for you. Order online, call us, 
                or use our mobile app for the ultimate convenience.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🌐</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Online Ordering</h3>
                    <p className="text-gray-600">
                      Order through our website 24/7. Easy to use, secure, and convenient.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-secondary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone Orders</h3>
                    <p className="text-gray-600">
                      Call us directly during business hours for personalized service.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">📱</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Mobile App</h3>
                    <p className="text-gray-600">
                      Download our app for quick ordering, loyalty rewards, and exclusive offers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="w-64 h-64 bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-2xl flex items-center justify-center mx-auto">
                <div className="text-center">
                  <span className="text-6xl mb-4 block">📱</span>
                  <h3 className="text-xl font-semibold text-secondary-800 mb-2">
                    Mobile App Coming Soon
                  </h3>
                  <p className="text-secondary-700 text-sm">
                    Get notified when our app launches
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our delivery service
            </p>
          </div>
          
          <div className="space-y-6">
            {[
              {
                question: 'What are your delivery hours?',
                answer: 'We deliver during all business hours: Monday-Friday 11:00 AM - 10:00 PM, Saturday-Sunday 10:00 AM - 11:00 PM.'
              },
              {
                question: 'How long does delivery take?',
                answer: 'Delivery times vary by location but typically range from 20-60 minutes. You can track your order in real-time.'
              },
              {
                question: 'Is there a minimum order amount?',
                answer: 'Yes, minimum order amounts vary by delivery area, ranging from $15-$30 before taxes and delivery fees.'
              },
              {
                question: 'Can I schedule delivery for later?',
                answer: 'Yes! You can schedule delivery up to 24 hours in advance through our online ordering system.'
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, debit cards, and cash upon delivery. Online payments are processed securely.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Ready to Order?
          </h2>
          <p className="text-xl text-secondary-100 mb-8 max-w-2xl mx-auto">
            Start your order now and enjoy delicious food delivered to your doorstep
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn-primary text-lg px-8 py-4">
              Order Now
            </Link>
            <Link to="/contact" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-secondary-600">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Delivery
