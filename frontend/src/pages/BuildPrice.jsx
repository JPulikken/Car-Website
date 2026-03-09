import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getCars, getVariants } from '../services/api'

function CarSelector({ cars, selectedCar, setSelectedCar }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">Select Car</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cars.map((car) => (
          <button
            key={car._id}
            onClick={() => setSelectedCar(car)}
            className={`p-4 rounded-xl border-2 transition-all ${
              selectedCar?._id === car._id
                ? 'border-hyundai-blue bg-hyundai-blue/5'
                : 'border-gray-200 hover:border-hyundai-blue/50'
            }`}
          >
            <img
              src={car.images?.[0] || 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=100'}
              alt={car.name}
              className="w-full h-20 object-contain mb-2"
            />
            <p className="font-medium text-sm">{car.name}</p>
            <p className="text-xs text-gray-500">₹{car.price?.toLocaleString('en-IN')}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

function VariantSelector({ variants, selectedVariant, setSelectedVariant }) {
  if (!variants || variants.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Select Variant</h3>
        <p className="text-gray-500">Select a car to see available variants</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">Select Variant</h3>
      <div className="space-y-3">
        {variants.map((variant) => (
          <button
            key={variant._id || variant.name}
            onClick={() => setSelectedVariant(variant)}
            className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between ${
              selectedVariant?.name === variant.name
                ? 'border-hyundai-blue bg-hyundai-blue/5'
                : 'border-gray-200 hover:border-hyundai-blue/50'
            }`}
          >
            <div className="text-left">
              <p className="font-semibold">{variant.name}</p>
              <p className="text-sm text-gray-500">
                {variant.fuelType} • {variant.transmission}
              </p>
            </div>
            <p className="text-hyundai-blue font-bold">
              ₹{(variant.price || 0).toLocaleString('en-IN')}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}

function ColorSelector({ colors, selectedColor, setSelectedColor }) {
  const defaultColors = [
    { name: 'Phantom Black', hex: '#1a1a1a' },
    { name: 'Polar White', hex: '#f5f5f5' },
    { name: 'Passion Orange', hex: '#ff6b35' },
    { name: 'Fiery Red', hex: '#d32f2f' },
    { name: 'Titanium Grey', hex: '#757575' },
    { name: 'Deep Ocean Blue', hex: '#1565c0' }
  ]

  const displayColors = colors || defaultColors

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">Select Color</h3>
      <div className="flex flex-wrap gap-3">
        {displayColors.map((color, index) => (
          <button
            key={index}
            onClick={() => setSelectedColor(color)}
            className={`w-12 h-12 rounded-full border-4 transition-all ${
              selectedColor?.name === color.name
                ? 'border-hyundai-blue scale-110'
                : 'border-gray-200 hover:scale-105'
            }`}
            style={{ backgroundColor: color.hex || color }}
            title={color.name || color}
          />
        ))}
      </div>
      {selectedColor && (
        <p className="mt-4 text-gray-600">
          Selected: <span className="font-semibold">{selectedColor.name || selectedColor}</span>
        </p>
      )}
    </div>
  )
}

function AccessoriesSelector({ accessories, selectedAccessories, toggleAccessory }) {
  const defaultAccessories = [
    { id: 1, name: 'Floor Mats', price: 2500 },
    { id: 2, name: 'Seat Covers', price: 8000 },
    { id: 3, name: 'Wheel Covers', price: 3500 },
    { id: 4, name: 'Body Cover', price: 4500 },
    { id: 5, name: 'USB Charger', price: 1200 },
    { id: 6, name: 'Dash Cam', price: 5500 }
  ]

  const items = accessories || defaultAccessories

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4">Accessories</h3>
      <div className="space-y-3">
        {items.map((item) => (
          <label
            key={item.id}
            className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
              selectedAccessories.includes(item)
                ? 'border-hyundai-blue bg-hyundai-blue/5'
                : 'border-gray-200 hover:border-hyundai-blue/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedAccessories.includes(item)}
                onChange={() => toggleAccessory(item)}
                className="w-5 h-5 text-hyundai-blue rounded"
              />
              <span className="font-medium">{item.name}</span>
            </div>
            <span className="text-gray-600">₹{item.price?.toLocaleString('en-IN')}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

function PriceSummary({ car, variant, color, accessories }) {
  const basePrice = variant?.price || car?.price || 0
  const accessoriesTotal = accessories.reduce((sum, item) => sum + (item.price || 0), 0)
  const totalPrice = basePrice + accessoriesTotal

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
      <h3 className="text-xl font-semibold mb-6">Price Summary</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Base Price</span>
          <span className="font-medium">₹{basePrice.toLocaleString('en-IN')}</span>
        </div>
        {color && (
          <div className="flex justify-between">
            <span className="text-gray-600">Color</span>
            <span className="font-medium">Included</span>
          </div>
        )}
        {accessoriesTotal > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-600">Accessories</span>
            <span className="font-medium">₹{accessoriesTotal.toLocaleString('en-IN')}</span>
          </div>
        )}
        <div className="border-t pt-3 flex justify-between">
          <span className="font-semibold">Total Price</span>
          <span className="text-2xl font-bold text-hyundai-blue">
            ₹{totalPrice.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <Link
          to={`/test-drive?car=${car?.name}`}
          className="btn-primary w-full text-center block"
        >
          Book Test Drive
        </Link>
        <button className="btn-secondary w-full">
          Download Quote
        </button>
      </div>
    </div>
  )
}

function BuildPrice() {
  const { carId } = useParams()
  const [cars, setCars] = useState([])
  const [selectedCar, setSelectedCar] = useState(null)
  const [variants, setVariants] = useState([])
  const [selectedVariant, setSelectedVariant] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedAccessories, setSelectedAccessories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await getCars()
        setCars(response.data)
        
        // If carId is provided, select that car
        if (carId) {
          const car = response.data.find(c => c._id === carId)
          if (car) {
            setSelectedCar(car)
            // Fetch variants for this car
            const variantsResponse = await getVariants(carId)
            setVariants(variantsResponse.data)
          }
        }
      } catch (error) {
        console.error('Error:', error)
        // Fallback data
        const fallbackCars = [
          { _id: '1', name: 'Creta', price: 1199000, images: ['https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=100'] },
          { _id: '2', name: 'Venue', price: 799000, images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=100'] },
          { _id: '3', name: 'Verna', price: 1095000, images: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=100'] },
          { _id: '4', name: 'i20', price: 719000, images: ['https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=100'] }
        ]
        setCars(fallbackCars)
        if (carId) {
          const car = fallbackCars.find(c => c._id === carId)
          if (car) setSelectedCar(car)
        }
      } finally {
        setLoading(false)
      }
    }
    fetchCars()
  }, [carId])

  useEffect(() => {
    const fetchVariants = async () => {
      if (selectedCar) {
        try {
          const response = await getVariants(selectedCar._id)
          setVariants(response.data)
          if (response.data.length > 0) {
            setSelectedVariant(response.data[0])
          }
        } catch (error) {
          console.error('Error:', error)
          setVariants([])
        }
      }
    }
    fetchVariants()
  }, [selectedCar])

  const toggleAccessory = (accessory) => {
    if (selectedAccessories.find(a => a.id === accessory.id)) {
      setSelectedAccessories(selectedAccessories.filter(a => a.id !== accessory.id))
    } else {
      setSelectedAccessories([...selectedAccessories, accessory])
    }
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
          <h1 className="text-4xl font-display font-bold">Build Your Car</h1>
          <p className="text-gray-300 mt-2">Customize your perfect Hyundai</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Configuration Options */}
          <div className="lg:col-span-2 space-y-6">
            <CarSelector
              cars={cars}
              selectedCar={selectedCar}
              setSelectedCar={setSelectedCar}
            />
            
            <VariantSelector
              variants={variants}
              selectedVariant={selectedVariant}
              setSelectedVariant={setSelectedVariant}
            />
            
            <ColorSelector
              selectedColor={selectedColor}
              setSelectedColor={setSelectedColor}
            />
            
            <AccessoriesSelector
              selectedAccessories={selectedAccessories}
              toggleAccessory={toggleAccessory}
            />
          </div>

          {/* Price Summary */}
          <div className="lg:col-span-1">
            <PriceSummary
              car={selectedCar}
              variant={selectedVariant}
              color={selectedColor}
              accessories={selectedAccessories}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BuildPrice

