
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  MapPin,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'
import './Login.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const user = await login(email.trim(), password)

      const destination =
        user.role === 'admin'
          ? '/admin'
          : location.state?.from?.pathname || '/dashboard'

      navigate(destination, { replace: true })
    } catch (err) {
      setError(err.message || 'Unable to login. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-layout">

        <section className="login-welcome">
          <div className="login-brand">
            <span className="login-brand-icon">
              <MapPin size={25} />
            </span>
            <span>Civic<span>Track</span></span>
          </div>

          <div className="login-welcome-content">
            <span className="login-eyebrow">
              BUILD A BETTER COMMUNITY
            </span>

            <h1>
              Your community.
              <br />
              Your voice.
              <br />
              <span>Your impact.</span>
            </h1>

            <p>
              Sign in to report civic issues, track progress
              and help make your neighbourhood better.
            </p>

            <div className="login-benefits">
              <div>
                <ShieldCheck size={19} />
                <span>Secure account access</span>
              </div>
              <div>
                <MapPin size={19} />
                <span>Location-based reporting</span>
              </div>
            </div>
          </div>

          <div className="login-welcome-footer">
            Making communities better, one report at a time.
          </div>
        </section>

        <section className="login-form-section">
          <div className="login-card">

            <div className="login-mobile-brand">
              <MapPin size={23} />
              <strong>CivicTrack</strong>
            </div>

            <span className="login-form-eyebrow">
              WELCOME BACK
            </span>

            <h2>Login to your account</h2>

            <p className="login-subtitle">
              Enter your details to continue to CivicTrack.
            </p>

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="login-email">
                  Email address
                </label>

                <div className="login-input-wrapper">
                  <Mail size={19} />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="login-password">
                  Password
                </label>

                <div className="login-input-wrapper">
                  <Lock size={19} />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword(value => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Login to CivicTrack'}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="login-divider">
              <span>OR</span>
            </div>

            <p className="login-register">
              Don't have an account?
              <Link to="/register"> Create account</Link>
            </p>

            <div className="login-security">
              <ShieldCheck size={17} />
              Your account is protected by secure authentication.
            </div>

          </div>
        </section>

      </div>
    </main>
  )
}
