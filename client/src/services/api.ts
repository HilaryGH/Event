import axios from 'axios'

// Base Axios instance for talking to the backend API
// The base URL can be overridden via Vite env: VITE_API_BASE_URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
})

export default api

