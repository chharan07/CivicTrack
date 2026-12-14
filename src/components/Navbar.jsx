
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { MapPin, Menu, X, UserCircle, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const closeMenu = () => setOpen(false)

  const navClass = ({ isActive }) =>
    `nav-link ${isActive ? 'active' : ''}`

  function handleLogout() {
    logout()
    closeMenu()
    navigate('/')
  }

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <MapPin size={22} />
          </span>
          <span>
            Civic<span className="brand-highlight">Track</span>
          </span>
        </Link>

        <button
          type="button"
          className="mobile-menu"
          onClick={() => setOpen(value => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" className={navClass} onClick={closeMenu}>
            Home
          </NavLink>

          <a href="/#how-it-works" className="nav-link" onClick={closeMenu}>
            How it works
          </a>

          {user ? (
            <>
              <NavLink to="/dashboard" className={navClass} onClick={closeMenu}>
                Dashboard
              </NavLink>

              <NavLink to="/report" className={navClass} onClick={closeMenu}>
                Report issue
              </NavLink>

              <NavLink to="/complaints" className={navClass} onClick={closeMenu}>
                My reports
              </NavLink>

              <NavLink to="/map" className={navClass} onClick={closeMenu}>
                Map
              </NavLink>

              {user.role === 'admin' && (
                <NavLink to="/admin" className={navClass} onClick={closeMenu}>
                  Admin
                </NavLink>
              )}

              <NavLink to="/profile" className={navClass} onClick={closeMenu}>
                <UserCircle size={17} />
                Profile
              </NavLink>

              <button
                type="button"
                className="btn btn-outline btn-small"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <a href="/#about" className="nav-link" onClick={closeMenu}>
                About
              </a>

              <NavLink to="/login" className={navClass} onClick={closeMenu}>
                Login
              </NavLink>

              <Link
                to="/register"
                className="btn btn-primary btn-small"
                onClick={closeMenu}
              >
                Get started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
