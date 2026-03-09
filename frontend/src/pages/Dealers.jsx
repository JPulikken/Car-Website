import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getDealers, getCities, getStates } from '../services/api'

function DealerCard({ dealer }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-lg p-6 card-hover"
    >
      <h3 className="text-xl font-semibold mb-3">{dealer.name}</h3>
      <div className="space-y-2 text-gray-600">
        <p className="flex items-start gap-2">
          <svg className="w-5 h-5 text-hyundai-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{dealer.address}</span>
        </p>
        <p className="flex items-center gap-2">
          <svg className="w-5 h-5 text-hyundai-blue flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{dealer.city}, {dealer.state} {dealer.pincode}</span>
        </p>
        <p className="flex items-center gap-2">
          <svg className="w-5 h-5 text-hyundai-blue flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>{dealer.phone}</span>
        </p>
        {dealer.email && (
          <p className="flex items-center gap-2">
            <svg className="w-5 h-5 text-hyundai-blue flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{dealer.email}</span>
          </p>
        )}
      </div>
      <div className="mt-4 pt-4 border-t flex gap-3">
        <a
          href={`tel:${dealer.phone}`}
          className="flex-1 btn-primary text-center text-sm py-2"
        >
          Call Now
        </a>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dealer.address + ', ' + dealer.city)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 btn-secondary text-center text-sm py-2"
        >
          Get Directions
        </a>
      </div>
    </motion.div>
  )
}

function Dealers() {
  const [dealers, setDealers] = useState([])
  const [cities, setCities] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    city: '',
    state: '',
    search: ''
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dealersRes, citiesRes, statesRes] = await Promise.all([
          getDealers(),
          getCities(),
          getStates()
        ])
        setDealers(dealersRes.data)
        setCities(citiesRes.data)
      } catch (error) {
        console.error('Error:', error)
        setDealers([
          { _id: '1', name: 'Hyundai Mumbai Central', address: 'Queen Anne Chambers, Marine Lines', city: 'Mumbai', state: 'Maharashtra', pincode: '400003', phone: '+91 22 2204 1234', email: 'mumbai.central@hyundai.com' },
          { _id: '2', name: 'Hyundai Delhi South', address: 'Plot No. 54, Nehru Place', city: 'New Delhi', state: 'Delhi', pincode: '110019', phone: '+91 11 2641 1234', email: 'delhi.south@hyundai.com' },
          { _id: '3', name: 'Hyundai Bangalore Indiranagar', address: 'No. 310, 100 Feet Road', city: 'Bangalore', state: 'Karnataka', pincode: '560038', phone: '+91 80 2525 1234', email: 'bangalore.indiranagar@hyundai.com' },
          { _id: '4', name: 'Hyundai Chennai Anna Nagar', address: 'Plot No. 143, 2nd Avenue', city: 'Chennai', state: 'Tamil Nadu', pincode: '600040', phone: '+91 44 2620 1234', email: 'chennai.annanagar@hyundai.com' },
          { _id: '5', name: 'Hyundai Hyderabad Jubilee Hills', address: 'Road No. 36, Jubilee Hills', city: 'Hyderabad', state: 'Telangana', pincode: '500033', phone: '+91 40 2360 1234', email: 'hyderabad.jubilee@hyundai.com' },
          { _id: '6', name: 'Hyundai Kolkata Park Street', address: '21, Park Street Area', city: 'Kolkata', state: 'West Bengal', pincode: '700016', phone: '+91 33 2229 1234', email: 'kolkata.parkstreet@hyundai.com' },
          { _id: '7', name: 'Hyundai Pune Koregaon Park', address: 'Survey No. 38/1, Koregaon Park', city: 'Pune', state: 'Maharashtra', pincode: '411001', phone: '+91 20 2605 1234', email: 'pune.koregaon@hyundai.com' },
          { _id: '8', name: 'Hyundai Ahmedabad SG Highway', address: 'Opp. Safal Parisar, SG Highway', city: 'Ahmedabad', state: 'Gujarat', pincode: '380015', phone: '+91 79 4020 1234', email: 'ahmedabad.sghighway@hyundai.com' }
        ])
        setCities(['Mumbai', 'New Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata', 'Pune', 'Ahmedabad'])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const filteredDealers = dealers.filter(dealer => {
    if (filters.city && dealer.city.toLowerCase() !== filters.city.toLowerCase()) return false
    if (filters.state && dealer.state.toLowerCase() !== filters.state.toLowerCase()) return false
    if (filters.search) {
      const search = filters.search.toLowerCase()
      return (
        dealer.name.toLowerCase().includes(search) ||
        dealer.city.toLowerCase().includes(search) ||
        dealer.address.toLowerCase().includes(search)
      )
    }
    return true
  })

  const states = [...new Set(dealers.map(d => d.state))]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-hyundai-blue text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl font-display font-bold">Locate a Dealer</h1>
          <p className="text-gray-300 mt-2">Find your nearest Hyundai dealership</p>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search by name or address"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hyundai-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <select
                value={filters.city}
                onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hyundai-blue"
              >
                <option value="">All Cities</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
              <select
                value={filters.state}
                onChange={(e) => setFilters({ ...filters, state: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hyundai-blue"
              >
                <option value="">All States</option>
                {states.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredDealers.length}</span> dealers
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-64 animate-pulse" />
            ))}
          </div>
        ) : filteredDealers.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No dealers found</p>
            <button 
              onClick={() => setFilters({ city: '', state: '', search: '' })}
              className="mt-4 text-hyundai-blue font-semibold hover:underline"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDealers.map((dealer) => (
              <DealerCard key={dealer._id} dealer={dealer} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dealers

