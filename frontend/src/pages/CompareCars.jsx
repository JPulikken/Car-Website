import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getCars } from '../services/api'

function CarSelect({ cars, selectedCars, onSelect, maxCars = 3 }) {
  const availableCars = cars.filter(c => !selectedCars.find(sc => sc._id === c._id))

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">Add Car to Compare</h3>
      {selectedCars.length >= maxCars ? (
        <p className="text-gray-500">Maximum {maxCars} cars can be compared</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {availableCars.map((car) => (
            <button
              key={car._id}
              onClick={() => onSelect(car)}
              className="p-4 rounded-xl border-2 border-gray-200 hover:border-hyundai-blue transition-all flex flex-col items-center"
            >
              <img
                src={car.images?.[0] || 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=100'}
                alt={car.name}
                className="w-20 h-16 object-contain mb-2"
              />
              <p className="font-medium text-sm">{car.name}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function CompareTable({ selectedCars, onRemove }) {
  if (selectedCars.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
        <div className="text-6xl mb-4">🚗</div>
        <h3 className="text-2xl font-semibold mb-2">No Cars Selected</h3>
        <p className="text-gray-500">Select cars from above to compare them</p>
      </div>
    )
  }

  const specs = [
    { label: 'Price', key: 'price', format: (v) => `₹${(v || 0).toLocaleString('en-IN')}` },
    { label: 'Category', key: 'category' },
    { label: 'Fuel Type', key: 'fuelType' },
    { label: 'Transmission', key: 'transmission' },
    { label: 'Engine', key: 'engine' },
    { label: 'Power', key: 'power' },
    { label: 'Torque', key: 'torque' },
    { label: 'Mileage', key: 'mileage' },
    { label: 'Seating', key: 'seating', format: (v) => `${v} Persons` }
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-4 font-semibold sticky left-0 bg-gray-50">Specification</th>
              {selectedCars.map((car) => (
                <th key={car._id} className="p-4 min-w-[200px]">
                  <div className="relative">
                    <button
                      onClick={() => onRemove(car)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm hover:bg-red-600"
                    >
                      ×
                    </button>
                    <img
                      src={car.images?.[0] || 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=100'}
                      alt={car.name}
                      className="w-full h-24 object-contain mb-2"
                    />
                    <p className="font-semibold">{car.name}</p>
                    <Link to={`/cars/${car._id}`} className="text-sm text-hyundai-blue hover:underline">
                      View Details
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {specs.map((spec, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="p-4 font-medium sticky left-0 bg-inherit">{spec.label}</td>
                {selectedCars.map((car) => (
                  <td key={car._id} className="p-4 text-center">
                    {spec.format ? spec.format(car[spec.key]) : car[spec.key] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function CompareCars() {
  const [cars, setCars] = useState([])
  const [selectedCars, setSelectedCars] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await getCars()
        setCars(response.data)
      } catch (error) {
        console.error('Error:', error)
        setCars([
          { _id: '1', name: 'Creta', price: 1199000, category: 'SUV', fuelType: 'Petrol', transmission: 'Manual/Automatic', engine: '1.5L U2 CRDi', power: '115 PS', torque: '144 Nm', mileage: '16.8 km/l', seating: 5, images: ['https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=100'] },
          { _id: '2', name: 'Venue', price: 799000, category: 'Sub-compact SUV', fuelType: 'Petrol', transmission: 'Manual/Automatic', engine: '1.2L Kappa', power: '83 PS', torque: '114 Nm', mileage: '17.5 km/l', seating: 5, images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=100'] },
          { _id: '3', name: 'Verna', price: 1095000, category: 'Sedan', fuelType: 'Petrol', transmission: 'Manual/Automatic', engine: '1.5L Gamma', power: '115 PS', torque: '144 Nm', mileage: '17.7 km/l', seating: 5, images: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=100'] },
          { _id: '4', name: 'Exter', price: 699000, category: 'Micro SUV', fuelType: 'Petrol', transmission: 'Manual/Automatic', engine: '1.2L Kappa', power: '83 PS', torque: '114 Nm', mileage: '19.4 km/l', seating: 5, images: ['https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=100'] },
          { _id: '5', name: 'Alcazar', price: 1699000, category: '7-seater SUV', fuelType: 'Diesel', transmission: 'Manual/Automatic', engine: '2.0L U2 CRDi', power: '159 PS', torque: '350 Nm', mileage: '16.3 km/l', seating: 7, images: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=100'] },
          { _id: '6', name: 'i20', price: 719000, category: 'Premium Hatchback', fuelType: 'Petrol', transmission: 'Manual/Automatic', engine: '1.2L Kappa', power: '83 PS', torque: '114 Nm', mileage: '19.8 km/l', seating: 5, images: ['https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=100'] },
          { _id: '7', name: 'Tucson', price: 2999000, category: 'Premium SUV', fuelType: 'Petrol', transmission: 'Automatic', engine: '2.0L Nu', power: '156 PS', torque: '192 Nm', mileage: '12.5 km/l', seating: 5, images: ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=100'] },
          { _id: '8', name: 'Ioniq 5', price: 4599000, category: 'Electric SUV', fuelType: 'Electric', transmission: 'Automatic', engine: 'Electric Motor', power: '217 PS', torque: '350 Nm', mileage: '631 km/charge', seating: 5, images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?w=100'] }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchCars()
  }, [])

  const handleSelectCar = (car) => {
    if (selectedCars.length < 3) {
      setSelectedCars([...selectedCars, car])
    }
  }

  const handleRemoveCar = (car) => {
    setSelectedCars(selectedCars.filter(c => c._id !== car._id))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-hyundai-blue"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-hyundai-blue text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl font-display font-bold">Compare Cars</h1>
          <p className="text-gray-300 mt-2">Compare features and specifications side by side</p>
        </div>
      </div>

      <div className="container-custom py-12 space-y-8">
        <CarSelect
          cars={cars}
          selectedCars={selectedCars}
          onSelect={handleSelectCar}
        />
        
        <CompareTable
          selectedCars={selectedCars}
          onRemove={handleRemoveCar}
        />
      </div>
    </div>
  )
}

export default CompareCars

