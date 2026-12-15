import { useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { FaCreditCard, FaCheckCircle } from 'react-icons/fa'
import API from '../services/api'

export default function Payment() {
  const {id} = useParams()
  const {state} = useLocation()
  const navigate = useNavigate()
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const [done,setDone] = useState(false)
  const booking = state?.booking
  const pay = async result => {
    setBusy(true); setError('')
    try {
      const {data}=await API.post(`bookings/${id}/payment/`,{payment_status:result})
      if(result==='success') setDone(true)
      else setError(data.message || 'Payment failed. Your booking remains pending.')
    } catch(e) { setError(e.response?.data?.error || e.response?.data?.detail || 'Payment request failed.') }
    finally { setBusy(false) }
  }
  if(done) {
    return (
      <main className="container page-container narrow-container">
        <div className="success-card">
          <FaCheckCircle/>
          <p className="eyebrow">PAYMENT COMPLETE</p>
          <h1>You're all set!</h1>
          <p>Your payment was successful and your booking is confirmed.</p>
          <p className="muted">Booking reference: <strong>{booking?.booking_reference || `#${id}`}</strong></p>
          <Link to="/my-trips" className="btn btn-primary mt-3">View my trips</Link>
        </div>
      </main>
      )}
  return <main className="container page-container narrow-container">
          <div className="page-title">
            <p className="eyebrow">SECURE CHECKOUT</p>
            <h1>Payment</h1>
            <p className="muted">This assignment uses a simulated payment flow. No real money is charged.</p>
          </div>
          <div className="panel-card">
            <div className="payment-icon">
              <FaCreditCard/>
            </div>
            <h3>Simulated payment</h3>
            <p className="muted">Choose a result to test the booking payment workflow.</p>
            {booking && <div className="summary-line total-line"><span>Amount to pay</span><strong>₹{Number(booking.total_price).toLocaleString('en-IN')}</strong></div>}
            {error && <div className="alert alert-warning mt-3">{error}</div>}
            <button className="btn btn-primary w-100 mt-3" disabled={busy} onClick={()=>pay('success')}>{busy?'Processing...':'Simulate successful payment'}</button>
            <button className="btn btn-outline-light w-100 mt-2" disabled={busy} onClick={()=>pay('failed')}>Simulate failed payment</button>
            <p className="small muted mt-3 mb-0">Booking ID: {id}</p>
          </div>
  </main>
}
