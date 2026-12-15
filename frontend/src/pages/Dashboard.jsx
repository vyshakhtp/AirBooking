
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlane, FaTicketAlt, FaSearch, FaArrowRight, FaGlobeAsia } from 'react-icons/fa'
import API from '../services/api'
import Loading from '../components/Loading'
import StatusBadge from '../components/StatusBadge'

export default function Dashboard() {
    const [flights, setFlights] = useState([])
    const [trips, setTrips] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        Promise.all([
            API.get('flights/'),
            API.get('bookings/my-trips/')
        ])
            .then(([f, b]) => {
                setFlights(Array.isArray(f.data) ? f.data : f.data.results || [])
                setTrips(Array.isArray(b.data) ? b.data : b.data.results || [])
            })
            .catch(() => setError('Could not load dashboard data. Check that the Django server is running.'))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <Loading text="Preparing your dashboard..." />

    return (
        <main className="container page-container">
            <section className="welcome-banner">
                <div>
                    <p className="eyebrow">AIRBOOKING OVERVIEW</p>
                    <h1>Where would you like to go?</h1>
                    <p>Search destinations, compare flights and plan your next trip.</p>
                    <Link className="btn btn-primary mt-2" to="/flights">
                        <FaSearch className="me-2" />Explore flights
                    </Link>
                </div>
                <div className="banner-plane">
                    <FaPlane />
                </div>
            </section>

            {error && <div className="alert alert-warning mt-3">{error}</div>}

            <div className="row g-3 stats-row">
                <div className="col-md-4">
                    <div className="stat-card">
                        <span className="stat-icon"><FaPlane /></span>
                        <div>
                            <small>Available flights</small>
                            <h3>{flights.length}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="stat-card">
                        <span className="stat-icon purple"><FaTicketAlt /></span>
                        <div>
                            <small>My bookings</small>
                            <h3>{trips.length}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="stat-card">
                        <span className="stat-icon green"><FaGlobeAsia /></span>
                        <div>
                            <small>Travel made simple</small>
                            <h3>Explore</h3>
                        </div>
                    </div>
                </div>
            </div>

            <section className="section-block">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">YOUR JOURNEYS</p>
                        <h2>Recent bookings</h2>
                    </div>
                    <Link to="/my-trips" className="text-link">
                        View all <FaArrowRight />
                    </Link>
                </div>

                {trips.length === 0 ? (
                    <div className="empty-state">
                        <FaTicketAlt />
                        <h4>No trips yet</h4>
                        <p>Your bookings will appear here once you reserve a flight.</p>
                        <Link to="/flights" className="btn btn-outline-info">
                            Find a flight
                        </Link>
                    </div>
                ) : (
                    <div className="table-responsive custom-table">
                        <table className="table align-middle">
                            <thead>
                                <tr>
                                    <th>Reference</th>
                                    <th>Route</th>
                                    <th>Departure</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {trips.slice(0, 5).map((t) => (
                                    <tr key={t.id}>
                                        <td className="fw-semibold">{t.booking_reference}</td>
                                        <td>{t.departure_airport} → {t.arrival_airport}</td>
                                        <td>
                                            {t.departure_time
                                                ? new Date(t.departure_time).toLocaleString()
                                                : '—'}
                                        </td>
                                        <td><StatusBadge value={t.booking_status} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    )
}