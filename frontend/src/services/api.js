import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/',
  headers: { 'Content-Type': 'application/json' }
})

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let refreshRequest = null

API.interceptors.response.use(
  response => response,
  async error => {
    const original = error.config
    if (error.response?.status === 401 && !original?._retry) {
      const refresh = localStorage.getItem('refresh_token')
      if (refresh && !original?.url?.includes('auth/token/refresh/')) {
        original._retry = true
        try {
          if (!refreshRequest) {
            refreshRequest = axios.post(
              `${API.defaults.baseURL}auth/token/refresh/`,
              { refresh }
            ).finally(() => { refreshRequest = null })
          }
          const response = await refreshRequest
          localStorage.setItem('access_token', response.data.access)
          original.headers.Authorization = `Bearer ${response.data.access}`
          return API(original)
        } catch (refreshError) {
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          window.dispatchEvent(new Event('auth:logout'))
          return Promise.reject(refreshError)
        }
      }
    }
    return Promise.reject(error)
  }
)

export default API
