
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  ArrowRight,
  MapPin,
  RefreshCw
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { api } from '../services/api'
import './Dashboard.css'

export default function Dashboard() {
  const { user } = useAuth()

  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadComplaints = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await api.getComplaints()
      setComplaints(Array.isArray(data) ? data : data?.complaints || [])
    } catch (err) {
      setError(err.message || 'Unable to load complaints.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadComplaints()
  }, [])

  const total = complaints.length
  const pending = complaints.filter(c =>
    ['pending', 'submitted', 'under_review'].includes(
      (c.status || '').toLowerCase()
    )
  ).length

  const resolved = complaints.filter(c =>
    (c.status || '').toLowerCase() === 'resolved'
  ).length

  const inProgress = complaints.filter(c =>
    ['in_progress', 'in progress'].includes(
      (c.status || '').toLowerCase()
    )
  ).length

  const getStatusClass = (status) => {
    const value = (status || 'pending').toLowerCase().replaceAll(' ', '_')
    return value
  }

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <main className="dashboard-page">
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">CITIZEN DASHBOARD</span>
          <h1>Welcome back, {user?.name?.split(' ')[0] || 'Citizen'}!</h1>
          <p>
            Track your complaints and help make your community a better place.
          </p>
        </div>

        <Link to="/report" className="dashboard-primary-btn">
          <Plus size={19} />
          Report an Issue
        </Link>
      </section>

      <section className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon blue">
            <FileText size={23} />
          </div>
          <div>
            <span>Total Complaints</span>
            <h2>{loading ? '—' : total}</h2>
            <small>All reports submitted</small>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon orange">
            <Clock size={23} />
          </div>
          <div>
            <span>Pending</span>
            <h2>{loading ? '—' : pending}</h2>
            <small>Awaiting action</small>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon purple">
            <RefreshCw size={23} />
          </div>
          <div>
            <span>In Progress</span>
            <h2>{loading ? '—' : inProgress}</h2>
            <small>Currently being handled</small>
          </div>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon green">
            <CheckCircle size={23} />
          </div>
          <div>
            <span>Resolved</span>
            <h2>{loading ? '—' : resolved}</h2>
            <small>Successfully completed</small>
          </div>
        </div>
      </section>

      <section className="dashboard-content-grid">
        <div className="dashboard-main-card">
          <div className="dashboard-section-heading">
            <div>
              <h2>Recent Complaints</h2>
              <p>Updates on the issues you have reported.</p>
            </div>

            <Link to="/complaints" className="dashboard-view-link">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="dashboard-message">Loading complaints...</div>
          ) : error ? (
            <div className="dashboard-message dashboard-error">
              <AlertCircle size={19} />
              {error}
              <button onClick={loadComplaints}>Try again</button>
            </div>
          ) : complaints.length === 0 ? (
            <div className="dashboard-empty">
              <div className="dashboard-empty-icon">
                <FileText size={30} />
              </div>
              <h3>No complaints yet</h3>
              <p>
                You haven't reported any civic issues. Start by reporting one.
              </p>
              <Link to="/report" className="dashboard-primary-btn">
                <Plus size={18} /> Report Your First Issue
              </Link>
            </div>
          ) : (
            <div className="dashboard-complaint-list">
              {complaints.slice(0, 5).map((complaint) => (
                <div className="dashboard-complaint-item" key={complaint.id}>
                  <div className="dashboard-complaint-icon">
                    <FileText size={20} />
                  </div>

                  <div className="dashboard-complaint-info">
                    <h3>{complaint.title}</h3>
                    <p>
                      {complaint.category || 'General'} ·{' '}
                      <MapPin size={13} />
                      {complaint.location || 'Location unavailable'}
                    </p>
                    <small>
                      Reported on {formatDate(complaint.created_at || complaint.createdAt)}
                    </small>
                  </div>

                  <span className={`dashboard-status ${getStatusClass(complaint.status)}`}>
                    {(complaint.status || 'Pending').replaceAll('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="dashboard-side-card">
          <div className="dashboard-side-icon">
            <MapPin size={25} />
          </div>
          <h2>Your Voice Matters</h2>
          <p>
            Every complaint helps authorities identify problems and improve
            public services in your neighbourhood.
          </p>

          <div className="dashboard-side-divider" />

          <h3>Quick Actions</h3>

          <Link to="/report" className="dashboard-action-link">
            <span><Plus size={17} /> Report an Issue</span>
            <ArrowRight size={17} />
          </Link>

          <Link to="/complaints" className="dashboard-action-link">
            <span><FileText size={17} /> Track Complaints</span>
            <ArrowRight size={17} />
          </Link>

          <Link to="/map" className="dashboard-action-link">
            <span><MapPin size={17} /> Explore Issue Map</span>
            <ArrowRight size={17} />
          </Link>

          <Link to="/profile" className="dashboard-action-link">
            <span><CheckCircle size={17} /> My Profile</span>
            <ArrowRight size={17} />
          </Link>
        </aside>
      </section>
    </main>
  )
}
