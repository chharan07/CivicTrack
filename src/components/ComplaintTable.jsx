
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function ComplaintTable({
  complaints = [],
  showReporter = false
}) {
  if (!complaints.length) {
    return (
      <div className="empty-state">
        <p>No complaints found.</p>
        <Link className="btn btn-primary" to="/report">
          Report an issue
        </Link>
      </div>
    )
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Complaint</th>
            <th>Location</th>
            {showReporter && <th>Reporter</th>}
            <th>Date</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {complaints.map(item => {
            const dateValue = item.created_at || item.createdAt
            const date = dateValue
              ? new Date(dateValue).toLocaleDateString()
              : 'Not available'

            return (
              <tr key={item.id}>
                <td>
                  <strong>{item.title}</strong>
                  <small>{item.id} · {item.category}</small>
                </td>

                <td>{item.location || 'Not provided'}</td>

                {showReporter && (
                  <td>{item.reporter || 'Resident'}</td>
                )}

                <td>{date}</td>

                <td>
                  <StatusBadge status={item.status} />
                </td>

                <td>
                  <Link
                    to="/complaints"
                    className="icon-link"
                    aria-label="View reports"
                  >
                    <ArrowUpRight size={17} />
                  </Link>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
