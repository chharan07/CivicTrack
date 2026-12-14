
import { useEffect, useState } from 'react'
import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  Users,
  RefreshCw
} from 'lucide-react'

import { api } from '../services/api'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'

const STATUSES = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved',
  'Rejected'
]

export default function Admin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  async function refresh() {
    try {
      setLoading(true)
      setError('')

      const data = await api.getAdminComplaints()
      setItems(data)
    } catch (err) {
      setError(err.message || 'Could not load complaints.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  async function update(id, status) {
    try {
      setError('')
      setUpdatingId(id)

      const updated = await api.updateComplaint(id, { status })

      setItems(previous =>
        previous.map(item => item.id === id ? updated : item)
      )
    } catch (err) {
      setError(err.message || 'Could not update complaint status.')
      await refresh()
    } finally {
      setUpdatingId(null)
    }
  }

  const openCount = items.filter(
    item => !['Resolved', 'Rejected'].includes(item.status)
  ).length

  const resolvedCount = items.filter(
    item => item.status === 'Resolved'
  ).length

  const categoryCount = new Set(items.map(item => item.category)).size

  return (
    <div className="container page-container">
      <PageHeader
        eyebrow="ADMINISTRATION"
        title="Manage community reports"
        description="Review incoming reports and update their progress."
        action={
          <button
            className="btn btn-outline"
            onClick={refresh}
            disabled={loading}
          >
            <RefreshCw size={16} />
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        }
      />

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        <StatCard
          icon={ClipboardList}
          label="Total reports"
          value={items.length}
        />

        <StatCard
          icon={Clock3}
          label="Open reports"
          value={openCount}
          tone="orange"
        />

        <StatCard
          icon={CheckCircle2}
          label="Resolved"
          value={resolvedCount}
          tone="green"
        />

        <StatCard
          icon={Users}
          label="Categories"
          value={categoryCount}
          tone="purple"
        />
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>All complaints</h2>
            <p>Update status as work progresses.</p>
          </div>
        </div>

        {loading ? (
          <p className="field-hint">Loading complaints...</p>
        ) : items.length === 0 ? (
          <div className="empty-state">
            <h3>No complaints yet</h3>
            <p>Submitted complaints will appear here.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Complaint</th>
                  <th>Reporter ID</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Update status</th>
                </tr>
              </thead>

              <tbody>
                {items.map(item => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.title}</strong>
                      <small>#{item.id} · {item.category}</small>
                    </td>

                    <td>Resident #{item.user_id}</td>
                    <td>{item.location}</td>

                    <td>
                      <StatusBadge status={item.status} />
                    </td>

                    <td>
                      <select
                        className="table-select"
                        value={item.status}
                        disabled={updatingId === item.id}
                        onChange={event => update(item.id, event.target.value)}
                      >
                        {STATUSES.map(status => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      {updatingId === item.id && <small>Updating...</small>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="field-hint">
        Admin permissions are verified by the FastAPI backend.
      </p>
    </div>
  )
}
