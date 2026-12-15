import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaPlaneDeparture, FaLock, FaUser } from 'react-icons/fa'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { login, updateUser } = useAuth()
  const navigate = useNavigate()

  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true)
    try {
      const { data } = await API.post('auth/login/', form)
      // JWT endpoint returns access and refresh. User details can be loaded later if needed.
      login(data, { username: form.username, is_staff: false })
      // The current backend login response contains JWTs only. Probe the
      // staff-only pending-users endpoint to identify admin accounts.
      try {
        await API.get('auth/admin/users/pending/')
        updateUser({ is_staff: true })
      } catch {
        // A normal approved user receives 403 here; that is expected.
      }
      navigate('/dashboard')
    } catch (err) {
      const detail = err.response?.data
      setError(detail?.non_field_errors?.[0] || detail?.detail || 'Login failed. Check your credentials and account approval.')
    } finally { setBusy(false) }
  }

  return <div className="auth-page">
    <div className="auth-card">
      <div className="auth-art">
        <div className="auth-art-icon">
          <FaPlaneDeparture />
        </div>
        <p className="eyebrow">YOUR JOURNEY STARTS HERE</p>
        <h2>Explore more.<br /><span>Worry less.</span></h2>
        <p>Find your next destination and manage every trip in one place.</p>
      </div>
      <div className="auth-form-wrap">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Sign in</h1>
        <p className="muted">Enter your account details to continue.</p>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={submit}>
          <label className="form-label">Username</label>
          <div className="input-icon">
            <FaUser />
            <input className="form-control" value={form.username} onChange={e => setForm({...form, username:e.target.value})} required placeholder="Your username" />
          </div>
          <label className="form-label mt-3">Password</label>
          <div className="input-icon">
            <FaLock />
            <input type="password" className="form-control" value={form.password} onChange={e => setForm({...form, password:e.target.value})} required placeholder="Your password" />
          </div>
          <button className="btn btn-primary w-100 mt-4" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
        </form>
        <p className="auth-switch">
          New to AirBooking? 
          <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  </div>
}
