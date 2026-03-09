import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Car APIs
export const getCars = (params) => api.get('/cars', { params })
export const getCarById = (id) => api.get(`/cars/${id}`)
export const createCar = (data) => api.post('/cars', data)
export const updateCar = (id, data) => api.put(`/cars/${id}`, data)
export const deleteCar = (id) => api.delete(`/cars/${id}`)
export const getVariants = (carId) => api.get(`/cars/${carId}/variants`)
export const createVariant = (data) => api.post('/cars/variants', data)
export const updateVariant = (id, data) => api.put(`/cars/variants/${id}`, data)
export const deleteVariant = (id) => api.delete(`/cars/variants/${id}`)

// Dealer APIs
export const getDealers = (params) => api.get('/dealers', { params })
export const getDealerById = (id) => api.get(`/dealers/${id}`)
export const createDealer = (data) => api.post('/dealers', data)
export const updateDealer = (id, data) => api.put(`/dealers/${id}`, data)
export const deleteDealer = (id) => api.delete(`/dealers/${id}`)
export const getCities = () => api.get('/dealers/cities')
export const getStates = () => api.get('/dealers/states')

// Test Drive APIs
export const createTestDrive = (data) => api.post('/test-drives', data)
export const getTestDrives = () => api.get('/test-drives')
export const getTestDriveStats = () => api.get('/test-drives/stats')
export const updateTestDriveStatus = (id, data) => api.put(`/test-drives/${id}`, data)
export const deleteTestDrive = (id) => api.delete(`/test-drives/${id}`)

// Admin APIs
export const adminLogin = (data) => api.post('/admin/login', data)
export const getAdminStats = () => api.get('/admin/stats')
export const seedData = () => api.post('/admin/seed')

export default api

