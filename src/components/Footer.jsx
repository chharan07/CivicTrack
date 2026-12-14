
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <MapPin size={18} />
          </span>
          <span>
            Civic<span>Track</span>
          </span>
        </Link>

        <p>Small reports. Meaningful improvements.</p>

        <span>
          © {new Date().getFullYear()} CivicTrack · Hackathon demo
        </span>
      </div>
    </footer>
  )
}
