import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getCars } from '../services/api'

function CarCard({ car }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      className="card-hover"
    >
      <Link to={`/cars/${car._id}`}>
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg h-full">
          <div className="relative h-56 overflow-hidden">
            <img
              src={car.images?.[0] || 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400'}
              alt={car.name}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
            {car.isElectric && (
              <span className="absolute top-4 left-4 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                Electric
              </span>
            )}
            {car.isFeatured && (
              <span className="absolute top-4 right-4 bg-hyundai-blue text-white text-xs font-semibold px-3 py-1 rounded-full">
                Featured
              </span>
            )}
          </div>
          <div className="p-6">
            <span className="text-sm text-gray-500">{car.category}</span>
            <h3 className="text-2xl font-semibold text-gray-900 mt-1">{car.name}</h3>
            {car.tagline && <p className="text-gray-600 text-sm mt-1">{car.tagline}</p>}
            
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {car.fuelType}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                {car.transmission?.split('/')[0] || 'Manual'}
              </span>
              {car.mileage && (
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {car.mileage}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between mt-6 pt-4 border-t">
              <div>
                <p className="text-sm text-gray-500">Starting from</p>
                <p className="text-2xl font-bold text-hyundai-blue">
                  ₹{car.price?.toLocaleString('en-IN') || '11,99,000'}
                </p>
              </div>
              <span className="text-hyundai-blue font-semibold flex items-center gap-1">
                View Details
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function FilterSection({ filters, setFilters, categories, fuelTypes }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hyundai-blue"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 mb-2">Fuel Type</label>
          <select
            value={filters.fuelType}
            onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hyundai-blue"
          >
            <option value="">All Fuel Types</option>
            {fuelTypes.map((fuel) => (
              <option key={fuel} value={fuel}>{fuel}</option>
            ))}
          </select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
          <select
            value={filters.priceRange}
            onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hyundai-blue"
          >
            <option value="">All Prices</option>
            <option value="0-1000000">Under ₹10 Lakh</option>
            <option value="1000000-1500000">₹10 - 15 Lakh</option>
            <option value="1500000-2500000">₹15 - 25 Lakh</option>
            <option value="2500000+">Above ₹25 Lakh</option>
          </select>
        </div>
      </div>
    </div>
  )
}

function Cars() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: '',
    fuelType: '',
    priceRange: ''
  })

  const categories = ['SUV', 'Sedan', 'Hatchback', 'Premium Hatchback', '7-seater SUV', 'Electric SUV', 'Sub-compact SUV', 'Micro SUV', 'Premium SUV']
  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'CNG']

  useEffect(() => {
    const fetchCars = async () => {
      setLoading(true)
      try {
        const response = await getCars(filters)
        let filteredCars = response.data
        
        // Additional client-side filtering
        if (filters.priceRange) {
          const [min, max] = filters.priceRange.split('-').map(p => parseInt(p) || Infinity)
          filteredCars = filteredCars.filter(car => {
            if (max === Infinity) return car.price >= min
            return car.price >= min && car.price <= max
          })
        }
        
        setCars(filteredCars)
      } catch (error) {
        console.error('Error fetching cars:', error)
        // Fallback data
        setCars([
          { _id: '1', name: 'Creta', price: 1199000, category: 'SUV', fuelType: 'Petrol', transmission: 'Manual/Automatic', mileage: '16.8 km/l', tagline: 'Bold. Wild. Iconic.', images: ['https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400'], isFeatured: true },
          { _id: '2', name: 'Venue', price: 799000, category: 'Sub-compact SUV', fuelType: 'Petrol', transmission: 'Manual/Automatic', mileage: '17.5 km/l', tagline: 'Style redefined.', images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400'] },
          { _id: '3', name: 'Verna', price: 1095000, category: 'Sedan', fuelType: 'Petrol', transmission: 'Manual/Automatic', mileage: '17.7 km/l', tagline: 'Elevate your drive.', images: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400'], isFeatured: true },
          { _id: '4', name: 'Exter', price: 699000, category: 'Micro SUV', fuelType: 'Petrol', transmission: 'Manual/Automatic', mileage: '19.4 km/l', tagline: 'Defy the ordinary.', images: ['https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400'] },
          { _id: '5', name: 'Alcazar', price: 1699000, category: '7-seater SUV', fuelType: 'Diesel', transmission: 'Manual/Automatic', mileage: '16.3 km/l', tagline: 'Every ride is grand.', images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400'], isFeatured: true },
          { _id: '6', name: 'i20', price: 719000, category: 'Premium Hatchback', fuelType: 'Petrol', transmission: 'Manual/Automatic', mileage: '19.8 km/l', tagline: 'Think. Feel. Drive.', images: ['https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=400'] },
          { _id: '7', name: 'Grand i10 Nios', price: 599000, category: 'Hatchback', fuelType: 'Petrol', transmission: 'Manual/Automatic', mileage: '20.7 km/l', tagline: 'New age. New name.', images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400'] },
          { _id: '8', name: 'Tucson', price: 2999000, category: 'Premium SUV', fuelType: 'Petrol', transmission: 'Automatic', mileage: '12.5 km/l', tagline: 'World class.', images: ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400'], isFeatured: true },
          { _id: '9', name: 'Ioniq 5', price: 4599000, category: 'Electric SUV', fuelType: 'Electric', transmission: 'Automatic', mileage: '631 km/charge', tagline: 'Future is electric.', images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400'], isFeatured: true, isElectric: true }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchCars()
  }, [filters.category, filters.fuelType])

  // Filter by price range client-side
  let displayCars = cars
  if (filters.priceRange) {
    const [min, max] = filters.priceRange.split('-').map(p => parseInt(p) || Infinity)
    displayCars = cars.filter(car => {
      if (max === Infinity) return car.price >= min
      return car.price >= min && car.price <= max
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative h-[300px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920"
          alt="Cars"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Our Cars
          </h1>
          <p className="text-xl text-gray-200">
            Discover the perfect vehicle for your family
          </p>
        </div>
      </div>

      <div className="container-custom py-12">
        <FilterSection 
          filters={filters} 
          setFilters={setFilters} 
          categories={categories}
          fuelTypes={fuelTypes}
        />

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{displayCars.length}</span> cars
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-[450px] animate-pulse" />
            ))}
          </div>
        ) : displayCars.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No cars found matching your criteria</p>
            <button 
              onClick={() => setFilters({ category: '', fuelType: '', priceRange: '' })}
              className="mt-4 text-hyundai-blue font-semibold hover:underline"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Cars

