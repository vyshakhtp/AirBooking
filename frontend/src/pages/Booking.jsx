
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaPlane, FaShieldAlt } from 'react-icons/fa'
import API from '../services/api'
import { useAuth } from '../context/AuthContext'
import Loading from '../components/Loading'

export default function Booking() {
    const { id } = useParams()
    const { user } = useAuth()
    const navigate = useNavigate()
    const [flight, setFlight] = useState(null)
    const [form, setForm] = useState({
        passenger_name: '',
        passenger_email: '',
        number_of_seats: 1
    })
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)

    useEffect(() => {
        API.get(`flights/${id}/`)
            .then((r) => setFlight(r.data))
            .catch(() => setError('Could not load flight.'))
    }, [id])

    const total = Number(flight?.price || 0) * Number(form.number_of_seats || 0)

    const submit = async (e) => {
        e.preventDefault()
        setError('')
        setBusy(true)

        try {
            const { data } = await API.post('bookings/', {
                ...form,
                flight: Number(id),
                number_of_seats: Number(form.number_of_seats)
            })
            navigate(`/payment/${data.booking.id}`, {
                state: { booking: data.booking }
            })
        } catch (err) {
            const d = err.response?.data
            setError(
                d?.error ||
                d?.detail ||
                Object.values(d || {}).flat().join(' ') ||
                'Booking could not be created.'
            )
        } finally {
            setBusy(false)
        }
    }

    if (!flight && !error) {
        return <Loading text="Loading booking form..." />
    }

    return (
        <main className="container page-container narrow-container">
            <div className="page-title">
                <p className="eyebrow">RESERVE YOUR SEAT</p>
                <h1>Passenger details</h1>
                <p className="muted">
                    Review your flight and enter the passenger information.
                </p>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {flight && (
                <div className="row g-4">
                    <div className="col-lg-7">
                        <form className="panel-card" onSubmit={submit}>
                            <h4>Passenger information</h4>

                            <label className="form-label mt-3">Passenger full name</label>
                            <input
                                className="form-control"
                                value={form.passenger_name}
                                onChange={(e) => setForm({
                                    ...form,
                                    passenger_name: e.target.value
                                })}
                                required
                            />

                            <label className="form-label mt-3">Passenger email</label>
                            <input
                                type="email"
                                className="form-control"
                                value={form.passenger_email}
                                onChange={(e) => setForm({
                                    ...form,
                                    passenger_email: e.target.value
                                })}
                                required
                            />

                            <label className="form-label mt-3">Number of seats</label>
                            <input
                                type="number"
                                min="1"
                                max={flight.available_seats}
                                className="form-control"
                                value={form.number_of_seats}
                                onChange={(e) => setForm({
                                    ...form,
                                    number_of_seats: e.target.value
                                })}
                                required
                            />

                            <div className="secure-note mt-4">
                                <FaShieldAlt /> Your seat availability and final fare are verified by the server.
                            </div>

                            <button
                                className="btn btn-primary w-100 mt-4"
                                disabled={busy || flight.available_seats < 1}
                            >
                                {busy ? 'Creating booking...' : 'Continue to payment'}
                            </button>
                        </form>
                    </div>

                    <div className="col-lg-5">
                        <div className="summary-card">
                            <p className="eyebrow">YOUR FLIGHT</p>
                            <h4>{flight.airline}</h4>
                            <small>{flight.flight_number}</small>

                            <div className="summary-route">
                                <strong>{flight.departure_airport}</strong>
                                <FaPlane />
                                <strong>{flight.arrival_airport}</strong>
                            </div>

                            <p className="muted small">
                                {new Date(flight.departure_time).toLocaleString()}
                            </p>

                            <hr />

                            <div className="summary-line">
                                <span>Price per seat</span>
                                <strong>₹{Number(flight.price).toLocaleString('en-IN')}</strong>
                            </div>

                            <div className="summary-line">
                                <span>Seats</span>
                                <strong>{form.number_of_seats}</strong>
                            </div>

                            <div className="summary-line total-line">
                                <span>Total</span>
                                <strong>₹{total.toLocaleString('en-IN')}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    )
}