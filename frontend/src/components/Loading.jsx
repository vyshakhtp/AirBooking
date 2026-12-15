export default function Loading({ text = 'Loading...' }) {
  return (
  <div className="loading-state">
    <div className="spinner-border text-info" role="status" />
    <span>{text}</span>
  </div>)
}
