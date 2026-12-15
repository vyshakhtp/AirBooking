
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaPlane, FaChair, FaArrowLeft } from 'react-icons/fa'
import API from '../services/api'
import Loading from '../components/Loading'
import StatusBadge from '../components/StatusBadge'

export default function FlightDetails() {
    const { id } = useParams()
    const [flight, setFlight] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        API.get(`flights/${id}/`)
            .then((r) => setFlight(r.data))
            .catch((e) => setError(e.response?.data?.detail || 'Flight not found.'))
    }, [id])

    if (error) {
        return (
            <main className="container page-container">
                <div className="alert alert-danger">{error}</div>
                <Link to="/flights">Back to flights</Link>
            </main>
        )
    }

    if (!flight) return <Loading text="Loading flight details..." />

    return (
        <main className="container page-container narrow-container">
            <Link to="/flights" className="back-link">
                <FaArrowLeft /> Back to results
            </Link>

            <div className="detail-card">
                <div className="detail-top">
                    <div>
                        <p className="eyebrow">FLIGHT DETAILS</p>
                        <h1>{flight.airline}</h1>
                        <p className="muted">{flight.flight_number}</p>
                    </div>
                    <StatusBadge value={flight.status} />
                </div>

                <div className="detail-route">
                    <div>
                        <small>DEPARTURE</small>
                        <h2>{flight.departure_airport}</h2>
                        <p>{new Date(flight.departure_time).toLocaleString()}</p>
                    </div>
                    <div className="detail-route-icon">
                        <FaPlane />
                    </div>
                    <div>
                        <small>ARRIVAL</small>
                        <h2>{flight.arrival_airport}</h2>
                        <p>{new Date(flight.arrival_time).toLocaleString()}</p>
                    </div>
                </div>

                <div className="detail-footer">
                    <div>
                        <small>PRICE PER SEAT</small>
                        <h2>₹{Number(flight.price).toLocaleString('en-IN')}</h2>
                    </div>
                    <div>
                        <small>SEATS AVAILABLE</small>
                        <h2><FaChair className="me-2" />{flight.available_seats}</h2>
                    </div>
                    <Link
                        to={`/book/${flight.id}`}
                        className="btn btn-primary btn-lg"
                        state={{ flight }}
                    >
                        Continue to booking
                    </Link>
                </div>
            </div>
        </main>
    )
}
