import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getCarById, getVariants } from '../services/api'

function ImageGallery({ images, name }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="space-y-4">
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden"
      >
        <img
          src={images?.[activeIndex] || images?.[0] || 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800'}
          alt={`${name} - Image ${activeIndex + 1}`}
          className="w-full h-full object-cover"
        />
      </motion.div>
      {images && images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                index === activeIndex ? 'border-hyundai-blue' : 'border-transparent'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function Specifications({ car }) {
  const specs = [
    { label: 'Engine', value: car.engine || '1.5L' },
    { label: 'Power', value: car.power || '115 PS' },
    { label: 'Torque', value: car.torque || '144 Nm' },
    { label: 'Mileage', value: car.mileage || '16.8 km/l' },
    { label: 'Fuel Type', value: car.fuelType || 'Petrol' },
    { label: 'Transmission', value: car.transmission || 'Manual' },
    { label: 'Seating', value: `${car.seating || 5} Persons` },
    { label: 'Boot Space', value: '433 L' }
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-2xl font-semibold mb-6">Specifications</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {specs.map((spec, index) => (
          <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
            <p className="text-sm text-gray-500 mb-1">{spec.label}</p>
            <p className="font-semibold text-gray-900">{spec.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Features({ features }) {
  const featureCategories = [
    { title: 'Infotainment', icon: '🎵', items: features?.infotainment || ['8-inch touchscreen', 'Apple CarPlay', 'Android Auto'] },
    { title: 'Safety', icon: '🛡️', items: features?.safety || ['6 airbags', 'ABS with EBD', 'ESC'] },
    { title: 'Connectivity', icon: '📱', items: features?.connectivity || ['Bluelink', 'Remote start'] },
    { title: 'Comfort', icon: '💺', items: features?.comfort || ['Leather seats', 'Sunroof'] }
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-2xl font-semibold mb-6">Features</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {featureCategories.map((category, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{category.icon}</span>
              <h4 className="font-semibold">{category.title}</h4>
            </div>
            <ul className="space-y-2">
              {category.items.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-600">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function Variants({ variants }) {
  if (!variants || variants.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-2xl font-semibold mb-6">Variants</h3>
        <p className="text-gray-500">No variants available</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-2xl font-semibold mb-6">Variants & Pricing</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4 font-semibold">Variant</th>
              <th className="text-left py-3 px-4 font-semibold">Price</th>
              <th className="text-left py-3 px-4 font-semibold">Fuel Type</th>
              <th className="text-left py-3 px-4 font-semibold">Transmission</th>
              <th className="text-left py-3 px-4 font-semibold">Mileage</th>
            </tr>
          </thead>
          <tbody>
            {variants.map((variant, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="py-4 px-4 font-medium">{variant.name}</td>
                <td className="py-4 px-4 text-hyundai-blue font-semibold">
                  ₹{variant.price?.toLocaleString('en-IN')}
                </td>
                <td className="py-4 px-4">{variant.fuelType}</td>
                <td className="py-4 px-4">{variant.transmission}</td>
                <td className="py-4 px-4">{variant.mileage || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function CarDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [car, setCar] = useState(null)
  const [variants, setVariants] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCarDetails = async () => {
      setLoading(true)
      try {
        const response = await getCarById(id)
        setCar(response.data.car)
        setVariants(response.data.variants)
      } catch (error) {
        console.error('Error fetching car:', error)
        // Fallback data
        const fallbackCar = {
          _id: id,
          name: 'Creta',
          tagline: 'Bold. Wild. Iconic.',
          price: 1199000,
          category: 'SUV',
          fuelType: 'Petrol',
          transmission: 'Manual/Automatic',
          mileage: '16.8 km/l',
          engine: '1.5L U2 CRDi',
          power: '115 PS',
          torque: '144 Nm',
          seating: 5,
          description: 'The Hyundai Creta is a subcompact crossover SUV that has become a household name in India. With its bold design, premium features, and reliable performance, the Creta continues to be one of the best-selling SUVs in the country.',
          images: [
            'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800',
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'
          ],
          features: {
            infotainment: ['8-inch touchscreen', 'Apple CarPlay', 'Android Auto', 'Voice commands'],
            safety: ['6 airbags', 'ABS with EBD', 'ESC', 'Rear parking sensors', '360 camera'],
            connectivity: ['Bluelink', 'Remote start', 'Geo-fencing'],
            comfort: ['Leather seats', 'Sunroof', 'Cooled glovebox', 'Wireless charging']
          },
          isFeatured: true,
          isLatest: true
        }
        setCar(fallbackCar)
        setVariants([
          { name: 'E', price: 1199000, fuelType: 'Petrol', transmission: 'Manual', mileage: '16.8 km/l' },
          { name: 'S', price: 1349000, fuelType: 'Petrol', transmission: 'Manual', mileage: '16.8 km/l' },
          { name: 'SX', price: 1549000, fuelType: 'Petrol', transmission: 'Automatic', mileage: '16.3 km/l' },
          { name: 'SX(O)', price: 1749000, fuelType: 'Diesel', transmission: 'Automatic', mileage: '18.5 km/l' }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchCarDetails()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-hyundai-blue"></div>
      </div>
    )
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg">Car not found</p>
          <Link to="/cars" className="mt-4 text-hyundai-blue font-semibold hover:underline">
            Back to Cars
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-[300px] md:h-[400px] overflow-hidden">
        <img
          src={car.images?.[0] || 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1200'}
          alt={car.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-white/80 text-sm">{car.category}</span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-1">{car.name}</h1>
              {car.tagline && <p className="text-xl text-gray-200 mt-2">{car.tagline}</p>}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <ImageGallery images={car.images} name={car.name} />
            <Specifications car={car} />
            <Features features={car.features} />
            <Variants variants={variants} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Price Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <p className="text-gray-500">Starting from</p>
                <p className="text-4xl font-bold text-hyundai-blue">
                  ₹{car.price?.toLocaleString('en-IN')}
                </p>
                <p className="text-sm text-gray-500 mt-1">*Ex-showroom price</p>
                
                <div className="flex flex-col gap-3 mt-6">
                  <Link
                    to={`/build-price/${car._id}`}
                    className="btn-primary text-center"
                  >
                    Build & Price
                  </Link>
                  <Link
                    to={`/test-drive?car=${car.name}`}
                    className="btn-secondary text-center"
                  >
                    Book Test Drive
                  </Link>
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Info</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Fuel Type</span>
                    <span className="font-medium">{car.fuelType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Transmission</span>
                    <span className="font-medium">{car.transmission?.split('/')[0]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Mileage</span>
                    <span className="font-medium">{car.mileage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Seating</span>
                    <span className="font-medium">{car.seating} Persons</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-4">About</h3>
                <p className="text-gray-600 leading-relaxed">{car.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarDetails

