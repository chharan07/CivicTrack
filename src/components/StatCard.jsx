
export default function StatCard({
  icon: Icon,
  label,
  value,
  tone = 'blue',
  note
}) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>
        <Icon size={21} />
      </div>

      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        {note && <small>{note}</small>}
      </div>
    </div>
  )
}
