
import { useEffect, useMemo, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import {
  Search,
  Filter,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  MapPin,
  CalendarDays,
  ArrowRight,
  RefreshCw
} from 'lucide-react'
import { api } from '../services/api'
import './Complaints.css'

export default function Complaints() {
  const location = useLocation()

  const [items, setItems] = useState([])
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadComplaints = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await api.getComplaints()
      setItems(Array.isArray(data) ? data : data?.complaints || [])
    } catch (err) {
      setError(err.message || 'Could not load complaints.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadComplaints()
  }, [])

  const normalizeStatus = (value) => {
    const status = (value || 'Pending').toLowerCase().replaceAll('_', ' ')

    if (status === 'submitted') return 'submitted'
    if (status === 'pending') return 'pending'
    if (status === 'under review') return 'under review'
    if (status === 'in progress') return 'in progress'
    if (status === 'resolved') return 'resolved'
    if (status === 'rejected') return 'rejected'

    return status
  }

  const counts = useMemo(() => ({
    total: items.length,
    pending: items.filter(item =>
      ['pending', 'submitted', 'under review'].includes(
        normalizeStatus(item.status)
      )
    ).length,
    progress: items.filter(item =>
      normalizeStatus(item.status) === 'in progress'
    ).length,
    resolved: items.filter(item =>
      normalizeStatus(item.status) === 'resolved'
    ).length
  }), [items])

  const filtered = useMemo(() => {
    return items.filter(item => {
      const currentStatus = normalizeStatus(item.status)

      const matchesStatus =
        status === 'All' || currentStatus === status.toLowerCase()

      const searchText = `
        ${item.title || ''}
        ${item.id || ''}
        ${item.location || ''}
        ${item.category || ''}
      `.toLowerCase()

      return matchesStatus && searchText.includes(query.toLowerCase())
    })
  }, [items, status, query])

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    const parsed = new Date(date)

    if (Number.isNaN(parsed.getTime())) return 'Date unavailable'

    return parsed.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const statusClass = (value) => {
    return normalizeStatus(value).replaceAll(' ', '-')
  }

  return (
    <main className="complaints-page">
      <section className="complaints-heading">
        <div>
          <span className="complaints-eyebrow">
            CIVICTRACK / REPORT HISTORY
          </span>
          <h1>My Complaints</h1>
          <p>
            Track your reported civic issues and stay updated on their progress.
          </p>
        </div>

        <Link to="/report" className="complaints-report-btn">
          + Report New Issue
        </Link>
      </section>

      {location.state?.success && (
        <div className="complaints-success">
          <CheckCircle size={19} />
          Your report was submitted successfully!
        </div>
      )}

      <section className="complaints-stats">
        <div className="complaints-stat-card">
          <div className="complaints-stat-icon blue">
            <FileText size={22} />
          </div>
          <div>
            <small>Total Reports</small>
            <h2>{loading ? '—' : counts.total}</h2>
          </div>
        </div>

        <div className="complaints-stat-card">
          <div className="complaints-stat-icon orange">
            <Clock size={22} />
          </div>
          <div>
            <small>Pending</small>
            <h2>{loading ? '—' : counts.pending}</h2>
          </div>
        </div>

        <div className="complaints-stat-card">
          <div className="complaints-stat-icon purple">
            <RefreshCw size={22} />
          </div>
          <div>
            <small>In Progress</small>
            <h2>{loading ? '—' : counts.progress}</h2>
          </div>
        </div>

        <div className="complaints-stat-card">
          <div className="complaints-stat-icon green">
            <CheckCircle size={22} />
          </div>
          <div>
            <small>Resolved</small>
            <h2>{loading ? '—' : counts.resolved}</h2>
          </div>
        </div>
      </section>

      <section className="complaints-main-card">
        <div className="complaints-section-heading">
          <div>
            <h2>All Reported Issues</h2>
            <p>View and filter your submitted complaints.</p>
          </div>

          <button
            className="complaints-refresh-btn"
            onClick={loadComplaints}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="complaints-filter-bar">
          <div className="complaints-search">
            <Search size={18} />
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search by title, ID, category or location..."
            />
          </div>

          <div className="complaints-select">
            <Filter size={17} />
            <select
              value={status}
              onChange={event => setStatus(event.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="complaints-error">
            <AlertCircle size={19} />
            {error}
            <button onClick={loadComplaints}>Try again</button>
          </div>
        )}

        {loading ? (
          <div className="complaints-empty">
            <RefreshCw size={27} className="complaints-spin" />
            <p>Loading your complaints...</p>
          </div>
        ) : filtered.length > 0 ? (
          <div className="complaints-list">
            {filtered.map(item => (
              <article className="complaint-card" key={item.id}>
                <div className="complaint-card-icon">
                  <FileText size={22} />
                </div>

                <div className="complaint-card-content">
                  <div className="complaint-card-top">
                    <div>
                      <h3>{item.title}</h3>
                      <span className="complaint-id">
                        Complaint #{item.id}
                      </span>
                    </div>

                    <span className={`complaint-status ${statusClass(item.status)}`}>
                      {normalizeStatus(item.status)}
                    </span>
                  </div>

                  <p className="complaint-description">
                    {item.description || 'No description provided.'}
                  </p>

                  <div className="complaint-card-meta">
                    <span>
                      <MapPin size={14} />
                      {item.location || 'Location unavailable'}
                    </span>
                    <span>
                      <CalendarDays size={14} />
                      {formatDate(item.created_at || item.createdAt)}
                    </span>
                    <span className="complaint-category">
                      {item.category || 'General'}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="complaints-empty">
            <div className="complaints-empty-icon">
              <FileText size={32} />
            </div>

            <h3>No complaints found</h3>
            <p>
              {items.length === 0
                ? "You haven't submitted any complaints yet."
                : 'Try changing your search or status filter.'}
            </p>

            {items.length === 0 && (
              <Link to="/report" className="complaints-report-btn">
                Report Your First Issue <ArrowRight size={17} />
              </Link>
            )}
          </div>
        )}
      </section>
    </main>
  )
}
