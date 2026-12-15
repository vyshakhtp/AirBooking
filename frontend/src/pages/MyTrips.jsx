
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlane, FaTicketAlt } from 'react-icons/fa'

import API from '../services/api'
import Loading from '../components/Loading'
import StatusBadge from '../components/StatusBadge'


export default function MyTrips() {

    const [trips, setTrips] = useState([])
    const [filter, setFilter] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')


    const load = async (type) => {

        setLoading(true)
        setError('')

        try {

            const { data } = await API.get(
                `bookings/my-trips/${type ? `?type=${type}` : ''}`
            )

            setTrips(
                Array.isArray(data) ? data : data.results || []
            )

        } catch (e) {

            setError(
                e.response?.data?.detail || 'Could not load your trips.'
            )

        } finally {

            setLoading(false)

        }
    }


    useEffect(() => {
        load(filter)
    }, [filter])


    const cancel = async (id) => {

        if (!window.confirm('Are you sure you want to cancel this booking?')) {
            return
        }

        try {

            await API.post(`bookings/${id}/cancel/`)
            load(filter)

        } catch (e) {

            setError(
                e.response?.data?.error ||
                e.response?.data?.detail ||
                'Cancellation failed.'
            )

        }
    }


    return (

        <main className="container page-container">

            <div className="page-title">

                <p className="eyebrow">
                    YOUR TRAVEL HISTORY
                </p>

                <h1>My trips</h1>

                <p className="muted">
                    All your reservations in one place.
                </p>

            </div>


            <div className="filter-tabs">

                {[
                    ['', 'All trips'],
                    ['upcoming', 'Upcoming'],
                    ['completed', 'Completed'],
                    ['cancelled', 'Cancelled']
                ].map(([value, label]) => (

                    <button
                        key={value}
                        className={filter === value ? 'active' : ''}
                        onClick={() => setFilter(value)}
                    >
                        {label}
                    </button>

                ))}

            </div>


            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}


            {loading ? (

                <Loading />

            ) : trips.length === 0 ? (

                <div className="empty-state">

                    <FaTicketAlt />

                    <h4>No bookings found</h4>

                    <p>
                        Search for a flight and book your next trip.
                    </p>

                    <Link to="/flights" className="btn btn-primary">
                        Find flights
                    </Link>

                </div>

            ) : (

                <div className="row g-3">

                    {trips.map((trip) => (

                        <div className="col-lg-6" key={trip.id}>

                            <div className="trip-card">

                                <div className="trip-card-head">

                                    <span className="eyebrow">
                                        BOOKING {trip.booking_reference}
                                    </span>

                                    <StatusBadge value={trip.booking_status} />

                                </div>


                                <div className="trip-route">

                                    <div>

                                        <small>FROM</small>

                                        <h2>
                                            {trip.departure_airport}
                                        </h2>

                                    </div>


                                    <FaPlane />


                                    <div>

                                        <small>TO</small>

                                        <h2>
                                            {trip.arrival_airport}
                                        </h2>

                                    </div>

                                </div>


                                <p className="muted small">
                                    {trip.airline} · {trip.flight_number}
                                </p>


                                <p className="small">

                                    {trip.departure_time
                                        ? new Date(trip.departure_time).toLocaleString()
                                        : 'Departure time unavailable'
                                    }

                                </p>


                                <div className="trip-card-foot">

                                    <span>
                                        ₹{Number(trip.total_price).toLocaleString('en-IN')}
                                        {' · '}
                                        {trip.number_of_seats} seat(s)
                                    </span>


                                    <span>
                                        Payment: {' '}
                                        <StatusBadge value={trip.payment_status} />
                                    </span>

                                </div>


                                {trip.booking_status !== 'cancelled' && (

                                    <button
                                        className="btn btn-outline-danger btn-sm mt-3"
                                        onClick={() => cancel(trip.id)}
                                    >
                                        Cancel booking
                                    </button>

                                )}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </main>

    )
}