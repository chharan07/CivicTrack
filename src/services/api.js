
const API_BASE_URL = 'https://civictrack-8u91.onrender.com'

const TOKEN_KEY = 'civictrack_access_token'

// Get saved authentication token
function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

// Save authentication token
function saveToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  }
}

// Remove authentication token
function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

// Common API request handler
async function request(endpoint, options = {}) {
  const token = getToken()

  const headers = {
    ...options.headers,
  }

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    })
  } catch (error) {
    throw new Error(
      'Cannot connect to CivicTrack server. Please check your internet connection.'
    )
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const message =
      data.detail ||
      data.message ||
      `Request failed with status ${response.status}`

    throw new Error(
      typeof message === 'string'
        ? message
        : JSON.stringify(message)
    )
  }

  return data
}

// API object
const api = {
  // Authentication helpers
  getToken,
  saveToken,
  clearToken,

  // Register user
  async register(userData) {
    return request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  },

  // Login user
  async login(email, password) {
    const data = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    if (data.access_token) {
      saveToken(data.access_token)
    }

    return data
  },

  // Get current logged-in user
  async getMe() {
    return request('/auth/me')
  },

  // Logout
  logout() {
    clearToken()
  },

  // Get user's complaints
  async getComplaints() {
    return request('/complaints')
  },

  // Create complaint
  async createComplaint(complaintData) {
    return request('/complaints', {
      method: 'POST',
      body: JSON.stringify(complaintData),
    })
  },

  // Get single complaint
  async getComplaint(id) {
    return request(`/complaints/${id}`)
  },

  // Admin: get all complaints
  async getAdminComplaints() {
    return request('/admin/complaints')
  },

  // Admin: update complaint
  async updateComplaint(id, updateData) {
    return request(`/admin/complaints/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updateData),
    })
  },
}

// Support named and default imports
export { api, getToken, saveToken, clearToken }
export default api
