
const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

const TOKEN_KEY = 'civictrack_access_token'

export const api = {
  getToken() {
    return localStorage.getItem(TOKEN_KEY)
  },

  setToken(token) {
    localStorage.setItem(TOKEN_KEY, token)
  },

  clearToken() {
    localStorage.removeItem(TOKEN_KEY)
  },

  async request(endpoint, options = {}) {
    const token = this.getToken()

    const headers = {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }

    let response

    try {
      response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers
      })
    } catch {
      throw new Error(
        `Cannot connect to CivicTrack backend at ${BASE_URL}. Check that FastAPI is running.`
      )
    }

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      const detail = data.detail
      const message = Array.isArray(detail)
        ? detail.map(item => item.msg).join(', ')
        : detail

      throw new Error(message || `Request failed with status ${response.status}`)
    }

    return data
  },

  async register(user) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: user.name,
        email: user.email,
        password: user.password
      })
    })
  },

  async login(email, password) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    })

    if (!data.access_token) {
      throw new Error('Backend login response did not contain an access token.')
    }

    this.setToken(data.access_token)
    return data
  },

  async getMe() {
    return this.request('/auth/me')
  },

  logout() {
    this.clearToken()
  },

  async getComplaints() {
    return this.request('/complaints')
  },

  async createComplaint(item) {
    return this.request('/complaints', {
      method: 'POST',
      body: JSON.stringify({
        title: item.title,
        category: item.category,
        description: item.description,
        location: item.location,
        latitude: item.latitude ?? null,
        longitude: item.longitude ?? null,
        photo_url: item.photo_url ?? null
      })
    })
  },

  async getComplaint(id) {
    return this.request(`/complaints/${id}`)
  },

  async getAdminComplaints() {
    return this.request('/admin/complaints')
  },

  async updateComplaint(id, updates) {
    return this.request(`/admin/complaints/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        status: updates.status,
        admin_note: updates.admin_note ?? null
      })
    })
  }
}
