import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getCars } from '../services/api'

function Hero() {
  return (
    <section className="min-h-[600px] flex items-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1920"
          alt="Hyundai Cars"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-block text-hyundai-blue font-semibold text-lg mb-4 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"
          >
            Welcome to Hyundai India
          </motion.span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
            Experience the
            <span className="block text-hyundai-blue">Future of Driving</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            Discover innovation that moves you. Premium vehicles designed for the modern Indian family.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/cars" className="btn-primary text-center">
              Explore Cars
            </Link>
            <Link to="/test-drive" className="btn-secondary bg-white/10 border-white text-white hover:bg-white hover:text-hyundai-blue text-center">
              Book Test Drive
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
        >
          <motion.div className="w-1 h-3 bg-white rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function FeaturedCars() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await getCars({ featured: true })
        setCars(response.data.slice(0, 4))
      } catch (error) {
        console.error('Error fetching cars:', error)
        // Use fallback data
        setCars([
          { _id: '1', name: 'Creta', price: 1199000, category: 'SUV', fuelType: 'Petrol', images: ['https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400'] },
          { _id: '2', name: 'Venue', price: 799000, category: 'SUV', fuelType: 'Petrol', images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400'] },
          { _id: '3', name: 'Verna', price: 1095000, category: 'Sedan', fuelType: 'Petrol', images: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400'] },
          { _id: '4', name: 'Ioniq 5', price: 4599000, category: 'Electric', fuelType: 'Electric', images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400'] }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchCars()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-hyundai-blue font-semibold text-sm uppercase tracking-wider">Our Collection</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">
            Featured Cars
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Discover our most popular models, loved by thousands of Indian families
          </p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-96 animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {cars.map((car) => (
              <motion.div
                key={car._id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="card-hover"
              >
                <Link to={`/cars/${car._id}`}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={car.images?.[0] || 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400'}
                        alt={car.name}
                        className="w-full h-full object-cover"
                      />
                      {car.isElectric && (
                        <span className="absolute top-4 right-4 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                          EV
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <span className="text-sm text-gray-500">{car.category}</span>
                      <h3 className="text-xl font-semibold text-gray-900 mt-1">{car.name}</h3>
                      <p className="text-hyundai-blue font-bold mt-2">
                        ₹{car.price?.toLocaleString('en-IN') || '11,99,000'}
                        <span className="text-sm text-gray-500 font-normal">*</span>
                      </p>
                      <div className="flex gap-4 mt-4 text-sm text-gray-600">
                        <span>{car.fuelType}</span>
                        <span>•</span>
                        <span>{car.transmission || 'Manual'}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        <div className="text-center mt-12">
          <Link to="/cars" className="btn-secondary inline-flex items-center gap-2">
            View All Cars
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

function ElectricVehicles() {
  return (
    <section className="section-padding bg-hyundai-blue text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">Sustainable Future</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mt-2">
              Electric Vehicles
            </h2>
            <p className="text-gray-300 mt-4 text-lg">
              Experience zero-emission driving without compromising on performance. 
              Our electric vehicles combine cutting-edge technology with sustainable design.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-3xl font-bold text-green-400">631 km</p>
                <p className="text-gray-300 text-sm">Range per charge</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-3xl font-bold text-green-400">18 min</p>
                <p className="text-gray-300 text-sm">Fast charging (10-80%)</p>
              </div>
            </div>
            <Link to="/cars?electric=true" className="btn-primary inline-flex items-center gap-2 mt-8">
              Explore EVs
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600"
              alt="Ioniq 5 Electric"
              className="w-full rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-xl">
              <p className="text-hyundai-blue font-bold text-2xl">Ioniq 5</p>
              <p className="text-gray-500 text-sm">Fully Electric</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Technology() {
  const features = [
    {
      icon: '⚡',
      title: 'Bluelink',
      description: 'Connected car technology with remote features, real-time tracking, and emergency services.'
    },
    {
      icon: '🛡️',
      title: 'Advanced Safety',
      description: '6 airbags, ESC, ABS with EBD, and 360° camera system for complete peace of mind.'
    },
    {
      icon: '🎵',
      title: 'Premium Audio',
      description: 'Immersive sound experience with Bose premium speakers and ambient lighting.'
    },
    {
      icon: '🔋',
      title: 'Smart Hybrid',
      description: 'Efficient hybrid technology that combines performance with fuel economy.'
    }
  ]

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-hyundai-blue font-semibold text-sm uppercase tracking-wider">Innovation</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">
            Technology & Features
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Cutting-edge technology designed to enhance your driving experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-lg card-hover"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CustomerReviews() {
  const reviews = [
    {
      name: 'Rajesh Kumar',
      car: 'Hyundai Creta',
      rating: 5,
      comment: 'Outstanding SUV with premium features. The driving experience is smooth and the cabin is very comfortable for long trips.'
    },
    {
      name: 'Priya Sharma',
      car: 'Hyundai Verna',
      rating: 5,
      comment: 'Love the design and features. The automatic transmission is great for city driving. Best sedan in this segment!'
    },
    {
      name: 'Amit Patel',
      car: 'Hyundai Ioniq 5',
      rating: 5,
      comment: 'Amazing electric vehicle! The range is impressive and charging is super fast. Truly the future of driving.'
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-hyundai-blue font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2">
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">"{review.comment}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-hyundai-blue rounded-full flex items-center justify-center text-white font-semibold">
                  {review.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.car}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  return (
    <section className="section-padding bg-gray-900 text-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Stay Updated
          </h2>
          <p className="text-gray-400 mb-8">
            Subscribe to our newsletter for the latest updates on new models, offers, and events.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-hyundai-blue"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Home() {
  return (
    <div>
      <Hero />
      <FeaturedCars />
      <ElectricVehicles />
      <Technology />
      <CustomerReviews />
      <Newsletter />
    </div>
  )
}

export default Home

