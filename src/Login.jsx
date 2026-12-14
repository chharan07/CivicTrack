
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Mail, Lock, LogIn, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Login.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      setLoading(true)

      await login(
        form.email.trim(),
        form.password
      )

      const destination = location.state?.from?.pathname || '/dashboard'
      navigate(destination, { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        err.message ||
        'Login failed. Please check your email and password.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-heading">
          <div className="login-logo">
            <LogIn size={28} />
          </div>

          <h1>Welcome back!</h1>
          <p>Login to continue using CivicTrack.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">

          <label htmlFor="login-email">Email address</label>
          <div className="login-input">
            <Mail size={19} />
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>

          <label htmlFor="login-password">Password</label>
          <div className="login-input">
            <Lock size={19} />
            <input
              id="login-password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="login-error">
              {String(error)}
            </div>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
            {!loading && <LogIn size={18} />}
          </button>

        </form>

        <div className="login-security">
          <ShieldCheck size={17} />
          <span>Your account is protected.</span>
        </div>

        <p className="login-register">
          Don't have an account?
          <Link to="/register"> Create account</Link>
        </p>

      </div>
    </div>
  )
}
