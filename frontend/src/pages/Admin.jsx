import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { adminLogin, getAdminStats, getTestDrives, getCars, seedData } from '../services/api'

function AdminLogin({ onLogin }) {
  const [formData, setFormData] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const response = await adminLogin(formData)
      localStorage.setItem('adminToken', response.data.token)
      onLogin(response.data.user)
    } catch (err) {
      setError('Invalid credentials. Use admin / admin123')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-hyundai-blue rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">H</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
          <p className="text-gray-500 mt-2">Hyundai Admin Panel</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hyundai-blue"
              placeholder="Enter username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-hyundai-blue"
              placeholder="Enter password"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Demo: admin / admin123
        </p>
      </motion.div>
    </div>
  )
}

function Dashboard({ user, onLogout }) {
  const [stats, setStats] = useState({ cars: 0, dealers: 0, testDrives: 0, pendingTestDrives: 0 })
  const [testDrives, setTestDrives] = useState([])
  const [cars, setCars] = useState([])
  const [activeTab, setActiveTab] = useState('dashboard')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, testDrivesRes, carsRes] = await Promise.all([
          getAdminStats(),
          getTestDrives(),
          getCars()
        ])
        setStats(statsRes.data)
        setTestDrives(testDrivesRes.data)
        setCars(carsRes.data)
      } catch (error) {
        console.error('Error:', error)
        // Use fallback data
        setStats({ cars: 9, dealers: 8, testDrives: 12, pendingTestDrives: 3 })
        setTestDrives([
          { _id: '1', name: 'John Doe', phone: '9876543210', carModel: 'Creta', city: 'Mumbai', preferredDate: '2024-12-25', status: 'pending' },
          { _id: '2', name: 'Jane Smith', phone: '9876543211', carModel: 'Verna', city: 'Delhi', preferredDate: '2024-12-26', status: 'confirmed' }
        ])
        setCars([
          { _id: '1', name: 'Creta', price: 1199000, category: 'SUV' },
          { _id: '2', name: 'Venue', price: 799000, category: 'SUV' }
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [activeTab])

  const handleSeed = async () => {
    try {
      await seedData()
      alert('Data seeded successfully!')
      window.location.reload()
    } catch (error) {
      alert('Error seeding data')
    }
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'test-drives', label: 'Test Drives' },
    { id: 'cars', label: 'Cars' }
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-hyundai-blue text-white">
        <div className="container-custom py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-hyundai-blue font-bold">H</span>
            </div>
            <div>
              <h1 className="font-bold">Hyundai Admin</h1>
              <p className="text-sm text-gray-300">Welcome, {user?.username || 'Admin'}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="container-custom py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Cars', value: stats.cars, color: 'bg-blue-500' },
            { label: 'Dealers', value: stats.dealers, color: 'bg-green-500' },
            { label: 'Test Drives', value: stats.testDrives, color: 'bg-purple-500' },
            { label: 'Pending', value: stats.pendingTestDrives, color: 'bg-yellow-500' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4`}>
                <span className="text-white font-bold text-xl">{stat.value}</span>
              </div>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="flex border-b">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-hyundai-blue border-b-2 border-hyundai-blue'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {loading ? (
              <div className="animate-pulse">Loading...</div>
            ) : activeTab === 'dashboard' && (
              <div className="text-center py-8">
                <p className="text-gray-500">Select a tab to view data</p>
                <button
                  onClick={handleSeed}
                  className="mt-4 btn-secondary"
                >
                  Seed Database
                </button>
              </div>
            )}

            {activeTab === 'test-drives' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Recent Test Drive Bookings</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Name</th>
                        <th className="text-left py-3 px-4">Phone</th>
                        <th className="text-left py-3 px-4">Car Model</th>
                        <th className="text-left py-3 px-4">City</th>
                        <th className="text-left py-3 px-4">Date</th>
                        <th className="text-left py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testDrives.map((td) => (
                        <tr key={td._id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">{td.name}</td>
                          <td className="py-3 px-4">{td.phone}</td>
                          <td className="py-3 px-4">{td.carModel}</td>
                          <td className="py-3 px-4">{td.city}</td>
                          <td className="py-3 px-4">{new Date(td.preferredDate).toLocaleDateString()}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              td.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              td.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {td.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'cars' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Cars Management</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cars.map((car) => (
                    <div key={car._id} className="border rounded-lg p-4">
                      <h4 className="font-semibold">{car.name}</h4>
                      <p className="text-gray-500">{car.category}</p>
                      <p className="text-hyundai-blue font-bold">₹{car.price?.toLocaleString('en-IN')}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function Admin() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      setUser({ username: 'admin', role: 'admin' })
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    setUser(null)
  }

  if (!user) {
    return <AdminLogin onLogin={handleLogin} />
  }

  return <Dashboard user={user} onLogout={handleLogout} />
}

export default Admin

