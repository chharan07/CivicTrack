
export default function StatusBadge({ status = 'Submitted' }) {
  const className = status.toLowerCase().replaceAll(' ', '-')

  return (
    <span className={`status-badge ${className}`}>
      {status}
    </span>
  )
}
