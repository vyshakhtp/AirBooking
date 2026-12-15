export default function StatusBadge({ value }) {
  const status = (value || 'unknown').toLowerCase()
  return (
  <span className={`status-badge status-${status}`}>
    {value || 'Unknown'}
  </span>
  )
}
