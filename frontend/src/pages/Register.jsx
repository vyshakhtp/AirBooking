import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'
import { FaUserPlus } from 'react-icons/fa'

export default function Register() {
  const [form, setForm] = useState({ username:'', email:'', first_name:'', last_name:'', password:'' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const update = e => setForm({...form, [e.target.name]:e.target.value})

  const submit = async e => {
    e.preventDefault(); setError(''); setSuccess(''); setBusy(true)
    try {
      await API.post('auth/register/', form)
      setSuccess('Registration successful. Your account is waiting for administrator approval. You can sign in after approval.')
      setTimeout(() => navigate('/login'), 2200)
    } catch (err) {
      const data = err.response?.data || {}
      setError(Object.entries(data).map(([k,v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`).join(' | ') || 'Registration failed.')
    } finally { setBusy(false) }
  }

  return (
  <div className="auth-page">
    <div className="auth-card register-card">
      <div className="auth-art">
        <div className="auth-art-icon">
          <FaUserPlus />
        </div>
        <p className="eyebrow">JOIN AIRBOOKING</p>
        <h2>Your next<br />
          <span>adventure awaits.</span>
        </h2>
        <p>Create an account to search flights, reserve seats and keep track of your journeys.</p>
      </div>
      <div className="auth-form-wrap">
        <p className="eyebrow">GET STARTED</p>
        <h1>Create account</h1>
        <p className="muted">Fill in your details below.</p>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        {success && <div className="alert alert-success py-2">{success}</div>}
        <form onSubmit={submit}>
          <div className="row">
            <div className="col-6">
              <label className="form-label">First name</label>
              <input className="form-control" name="first_name" value={form.first_name} onChange={update} required />
            </div>
            <div className="col-6">
              <label className="form-label">Last name</label>
              <input className="form-control" name="last_name" value={form.last_name} onChange={update} required />
            </div>
          </div>
          <label className="form-label mt-3">Username</label>
          <input className="form-control" name="username" value={form.username} onChange={update} required />
          <label className="form-label mt-3">Email</label>
          <input type="email" className="form-control" name="email" value={form.email} onChange={update} required />
          <label className="form-label mt-3">Password</label>
          <input type="password" minLength="8" className="form-control" name="password" value={form.password} onChange={update} required />
          <button className="btn btn-primary w-100 mt-4" disabled={busy}>{busy ? 'Creating account...' : 'Create account'}</button>
        </form>
        <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  </div>
  )
}
