
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FaSearch, FaPlane, FaChair } from 'react-icons/fa'

import API from '../services/api'
import Loading from '../components/Loading'
import StatusBadge from '../components/StatusBadge'

export default function FlightSearch() {
    const [params, setParams] = useSearchParams()
    const [form, setForm] = useState({
        departure: params.get('departure') || '',
        arrival: params.get('arrival') || '',
        date: params.get('date') || ''
    })
    const [flights, setFlights] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const search = async (e) => {
        e?.preventDefault()
        setLoading(true)
        setError('')

        const query = new URLSearchParams()
        Object.entries(form).forEach(([key, value]) => {
            if (value) query.set(key, value)
        })

        setParams(query)

        try {
            const { data } = await API.get(`flights/search/?${query.toString()}`)
            setFlights(Array.isArray(data) ? data : data.results || [])
        } catch (err) {
            setError(err.response?.data?.detail || 'Unable to search flights.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        search()
    }, [])

    return (
        <main className="container page-container">
            <div className="page-title">
                <p className="eyebrow">DISCOVER YOUR NEXT DESTINATION</p>
                <h1>Find your flight</h1>
                <p className="muted">
                    Search available flights and choose the journey that suits you.
                </p>
            </div>

            <form className="search-panel row g-3 align-items-end" onSubmit={search}>
                <div className="col-lg-4">
                    <label className="form-label">From airport</label>
                    <input
                        className="form-control"
                        placeholder="e.g. COK"
                        value={form.departure}
                        onChange={(e) => setForm({
                            ...form,
                            departure: e.target.value.toUpperCase()
                        })}
                    />
                </div>

                <div className="col-lg-4">
                    <label className="form-label">To airport</label>
                    <input
                        className="form-control"
                        placeholder="e.g. BLR"
                        value={form.arrival}
                        onChange={(e) => setForm({
                            ...form,
                            arrival: e.target.value.toUpperCase()
                        })}
                    />
                </div>

                <div className="col-lg-2">
                    <label className="form-label">Travel date</label>
                    <input
                        type="date"
                        className="form-control"
                        value={form.date}
                        onChange={(e) => setForm({
                            ...form,
                            date: e.target.value
                        })}
                    />
                </div>

                <div className="col-lg-2">
                    <button className="btn btn-primary w-100">
                        <FaSearch className="me-2" />
                        Search
                    </button>
                </div>
            </form>

            <div className="section-heading mt-5">
                <div>
                    <p className="eyebrow">FLIGHT RESULTS</p>
                    <h2>{flights.length} flights found</h2>
                </div>
            </div>

            {loading ? (
                <Loading text="Searching flights..." />
            ) : error ? (
                <div className="alert alert-danger">{error}</div>
            ) : flights.length === 0 ? (
                <div className="empty-state">
                    <FaPlane />
                    <h4>No flights found</h4>
                    <p>Try changing your airports or travel date.</p>
                </div>
            ) : (
                <div className="row g-3">
                    {flights.map((flight) => (
                        <div className="col-12" key={flight.id}>
                            <div className="flight-card">
                                <div className="flight-airline">
                                    <div className="airline-logo">
                                        <FaPlane />
                                    </div>
                                    <div>
                                        <strong>{flight.airline}</strong>
                                        <small>{flight.flight_number}</small>
                                    </div>
                                </div>

                                <div className="flight-route">
                                    <div>
                                        <strong>{flight.departure_airport}</strong>
                                        <small>
                                            {new Date(flight.departure_time).toLocaleString()}
                                        </small>
                                    </div>

                                    <div className="route-line">
                                        <FaPlane />
                                        <span />
                                    </div>

                                    <div>
                                        <strong>{flight.arrival_airport}</strong>
                                        <small>
                                            {new Date(flight.arrival_time).toLocaleString()}
                                        </small>
                                    </div>
                                </div>

                                <div className="flight-meta">
                                    <StatusBadge value={flight.status} />
                                    <small>
                                        <FaChair /> {flight.available_seats} seats
                                    </small>
                                </div>

                                <div className="flight-price">
                                    <strong>
                                        ₹{Number(flight.price).toLocaleString('en-IN')}
                                    </strong>
                                    <small>per passenger</small>
                                    <Link
                                        className="btn btn-primary btn-sm mt-2"
                                        to={`/flights/${flight.id}`}
                                    >
                                        View flight
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    )
}
