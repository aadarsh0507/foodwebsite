import { Link } from 'react-router-dom'
import { Star, Users, Award, Clock, MapPin, Phone, Mail } from 'lucide-react'

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-6">
              Our Story
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From humble beginnings to culinary excellence, Gourmet Haven has been serving 
              unforgettable dining experiences for over a decade.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To create extraordinary culinary experiences that delight our guests, 
                celebrate local ingredients, and showcase the artistry of our talented chefs. 
                We believe that every meal should be a memorable journey of flavors and emotions.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our commitment to excellence extends beyond the kitchen to every aspect 
                of your dining experience, from the warm welcome to the final farewell.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 text-center">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-2xl font-display font-bold text-primary-800 mb-4">
                Culinary Excellence
              </h3>
              <p className="text-primary-700">
                Every dish tells a story of passion, creativity, and dedication to quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Gourmet Haven
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on quality, using only the finest ingredients 
                and maintaining the highest standards in everything we do.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Guest Focus</h3>
              <p className="text-gray-600">
                Our guests are at the heart of everything we do. We strive to exceed 
                expectations and create lasting memories with every visit.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600">
                We constantly push culinary boundaries, embracing new techniques 
                while honoring traditional flavors and methods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate individuals behind every exceptional dining experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Chef Maria Rodriguez',
                role: 'Executive Chef',
                description: 'Award-winning chef with 15+ years of culinary expertise',
                emoji: '👨‍🍳'
              },
              {
                name: 'Sarah Johnson',
                role: 'Restaurant Manager',
                description: 'Ensuring every guest receives exceptional service',
                emoji: '👩‍💼'
              },
              {
                name: 'Chef David Chen',
                role: 'Sous Chef',
                description: 'Creative culinary artist specializing in fusion cuisine',
                emoji: '👨‍🍳'
              }
            ].map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="text-4xl mb-4">{member.emoji}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Visit Us Today
            </h2>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Experience the magic of Gourmet Haven for yourself
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-primary-100">
                123 Gourmet Street<br />
                Foodie City, FC 12345
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Hours</h3>
              <p className="text-primary-100">
                Mon-Fri: 11:00 AM - 10:00 PM<br />
                Sat-Sun: 10:00 AM - 11:00 PM
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Contact</h3>
              <p className="text-primary-100">
                (555) 123-4567<br />
                info@gourmethaven.com
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/contact" className="btn-secondary text-lg px-8 py-4">
              Make a Reservation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
