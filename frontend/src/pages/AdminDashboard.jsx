
import { useEffect, useState } from 'react'
import { FaUsers, FaPlane, FaCheck, FaTimes, FaPlus, FaTrash, FaEdit } from 'react-icons/fa'
import API from '../services/api'
import Loading from '../components/Loading'
import StatusBadge from '../components/StatusBadge'

const emptyFlight = {
    flight_number: '',
    airline: '',
    departure_airport: '',
    arrival_airport: '',
    departure_time: '',
    arrival_time: '',
    price: '',
    total_seats: 100,
    available_seats: 100,
    status: 'scheduled'
}

export default function AdminDashboard() {
    const [users, setUsers] = useState([])
    const [flights, setFlights] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [form, setForm] = useState(emptyFlight)
    const [editing, setEditing] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [busy, setBusy] = useState(false)

    const load = async () => {
        setLoading(true)
        setError('')
        try {
            const [u, f] = await Promise.all([
                API.get('auth/admin/users/pending/'),
                API.get('flights/')
            ])
            setUsers(Array.isArray(u.data) ? u.data : u.data.results || [])
            setFlights(Array.isArray(f.data) ? f.data : f.data.results || [])
        } catch (e) {
            setError(e.response?.data?.detail || 'Unable to load admin data. Check that you are logged in with a staff/admin account.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        load()
    }, [])

    const decide = async (id, action) => {
        try {
            await API.post(`auth/admin/users/${id}/${action}/`)
            load()
        } catch (e) {
            setError(e.response?.data?.detail || `Could not ${action} user.`)
        }
    }

    const submitFlight = async (e) => {
        e.preventDefault()
        setBusy(true)
        setError('')

        try {
            const payload = {
                ...form,
                price: String(form.price),
                total_seats: Number(form.total_seats),
                available_seats: Number(form.available_seats)
            }

            if (editing) {
                await API.put(`flights/${editing}/`, payload)
            } else {
                await API.post('flights/', payload)
            }

            setForm(emptyFlight)
            setEditing(null)
            setShowForm(false)
            load()
        } catch (e) {
            setError(JSON.stringify(e.response?.data || 'Unable to save flight.'))
        } finally {
            setBusy(false)
        }
    }

    const editFlight = (f) => {
        setEditing(f.id)
        setForm({
            ...f,
            departure_time: f.departure_time?.slice(0, 16),
            arrival_time: f.arrival_time?.slice(0, 16)
        })
        setShowForm(true)
    }

    const deleteFlight = async (id) => {
        if (!window.confirm('Delete this flight? Flights with bookings may not be deletable.')) return

        try {
            await API.delete(`flights/${id}/`)
            load()
        } catch (e) {
            setError(e.response?.data?.detail || 'Could not delete flight.')
        }
    }

    if (loading) return <Loading text="Loading admin dashboard..." />

    return (
        <main className="container page-container">
            <div className="page-title">
                <p className="eyebrow">CONTROL CENTRE</p>
                <h1>Admin dashboard</h1>
                <p className="muted">Manage registrations and flight inventory.</p>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="row g-3 mb-4">
                <div className="col-md-6">
                    <div className="stat-card">
                        <span className="stat-icon purple"><FaUsers /></span>
                        <div>
                            <small>Pending approvals</small>
                            <h3>{users.length}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="stat-card">
                        <span className="stat-icon"><FaPlane /></span>
                        <div>
                            <small>Flights in system</small>
                            <h3>{flights.length}</h3>
                        </div>
                    </div>
                </div>
            </div>

            <section className="section-block">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">ACCOUNT ACCESS</p>
                        <h2>Pending users</h2>
                    </div>
                </div>

                {users.length === 0 ? (
                    <div className="empty-state compact">
                        <FaUsers />
                        <p>No pending users.</p>
                    </div>
                ) : (
                    <div className="table-responsive custom-table">
                        <table className="table align-middle">
                            <thead>
                                <tr>
                                    <th>Username</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u) => (
                                    <tr key={u.id}>
                                        <td>{u.username}</td>
                                        <td>{u.first_name} {u.last_name}</td>
                                        <td>{u.email}</td>
                                        <td>
                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() => decide(u.id, 'approve')}
                                            >
                                                <FaCheck />
                                            </button>
                                            <button
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() => decide(u.id, 'reject')}
                                            >
                                                <FaTimes />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            <section className="section-block">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">FLIGHT INVENTORY</p>
                        <h2>Manage flights</h2>
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={() => {
                            setEditing(null)
                            setForm(emptyFlight)
                            setShowForm(!showForm)
                        }}
                    >
                        <FaPlus className="me-2" />Add flight
                    </button>
                </div>

                {showForm && (
                    <form className="panel-card mb-4" onSubmit={submitFlight}>
                        <h4>{editing ? 'Edit flight' : 'Add new flight'}</h4>
                        <div className="row g-3 mt-1">
                            {['flight_number', 'airline', 'departure_airport', 'arrival_airport'].map((k) => (
                                <div className="col-md-3" key={k}>
                                    <label className="form-label">{k.replaceAll('_', ' ')}</label>
                                    <input
                                        className="form-control"
                                        value={form[k]}
                                        onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                                        required
                                    />
                                </div>
                            ))}

                            <div className="col-md-3">
                                <label className="form-label">Departure time</label>
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    value={form.departure_time}
                                    onChange={(e) => setForm({ ...form, departure_time: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Arrival time</label>
                                <input
                                    type="datetime-local"
                                    className="form-control"
                                    value={form.arrival_time}
                                    onChange={(e) => setForm({ ...form, arrival_time: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="col-md-2">
                                <label className="form-label">Price</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    className="form-control"
                                    value={form.price}
                                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="col-md-2">
                                <label className="form-label">Total seats</label>
                                <input
                                    type="number"
                                    min="1"
                                    className="form-control"
                                    value={form.total_seats}
                                    onChange={(e) => setForm({
                                        ...form,
                                        total_seats: e.target.value,
                                        available_seats: editing ? form.available_seats : e.target.value
                                    })}
                                    required
                                />
                            </div>

                            <div className="col-md-2">
                                <label className="form-label">Available seats</label>
                                <input
                                    type="number"
                                    min="0"
                                    className="form-control"
                                    value={form.available_seats}
                                    onChange={(e) => setForm({ ...form, available_seats: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="col-md-2">
                                <label className="form-label">Status</label>
                                <select
                                    className="form-select"
                                    value={form.status}
                                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                                >
                                    <option value="scheduled">Scheduled</option>
                                    <option value="on_time">On time</option>
                                    <option value="delayed">Delayed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-3">
                            <button className="btn btn-primary me-2" disabled={busy}>
                                {busy ? 'Saving...' : 'Save flight'}
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline-light"
                                onClick={() => setShowForm(false)}
                            >
                                Close
                            </button>
                        </div>
                    </form>
                )}

                <div className="table-responsive custom-table">
                    <table className="table align-middle">
                        <thead>
                            <tr>
                                <th>Flight</th>
                                <th>Route</th>
                                <th>Departure</th>
                                <th>Seats</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {flights.map((f) => (
                                <tr key={f.id}>
                                    <td>
                                        <strong>{f.flight_number}</strong>
                                        <small className="d-block muted">{f.airline}</small>
                                    </td>
                                    <td>{f.departure_airport} → {f.arrival_airport}</td>
                                    <td>{new Date(f.departure_time).toLocaleString()}</td>
                                    <td>{f.available_seats}/{f.total_seats}</td>
                                    <td><StatusBadge value={f.status} /></td>
                                    <td>
                                        <button
                                            className="btn btn-outline-info btn-sm me-2"
                                            onClick={() => editFlight(f)}
                                        >
                                            <FaEdit />
                                        </button>
                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() => deleteFlight(f.id)}
                                        >
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    )
}
