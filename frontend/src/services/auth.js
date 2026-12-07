import api from './api'

// Login an existing user
export const loginUser = async (credentials) => {
  const response = await api.post(
    '/api/auth/login',
    credentials
  )

  return response.data
}

// Register a new customer
export const registerCustomer = async (userData) => {
  const response = await api.post(
    '/api/auth/register',
    userData
  )

  return response.data
}

// Register a restaurant owner
export const registerOwner = async (userData) => {
  const response = await api.post(
    '/api/auth/register/owner',
    userData
  )

  return response.data
}
