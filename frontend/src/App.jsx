import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import FlightSearch from './pages/FlightSearch.jsx'
import FlightDetails from './pages/FlightDetails.jsx'
import Booking from './pages/Booking.jsx'
import Payment from './pages/Payment.jsx'
import MyTrips from './pages/MyTrips.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'

function HomeRedirect() {
  return <Navigate to={localStorage.getItem('access_token') ? '/dashboard' : '/login'} replace />
}

export default function App() {
  return <div className="app-shell">
    <Navbar />
    <Routes>
      <Route path="/" element={<HomeRedirect/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route element={<ProtectedRoute/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/flights" element={<FlightSearch/>}/>
        <Route path="/flights/:id" element={<FlightDetails/>}/>
        <Route path="/book/:id" element={<Booking/>}/>
        <Route path="/payment/:id" element={<Payment/>}/>
        <Route path="/my-trips" element={<MyTrips/>}/>
      </Route>
      <Route element={<ProtectedRoute adminOnly/>}>
        <Route path="/admin" element={<AdminDashboard/>}/>
      </Route>
      <Route path="*" element={<HomeRedirect/>}/>
    </Routes>
    <footer className="app-footer"><div className="container">© {new Date().getFullYear()} AirBooking · Plan your journey with confidence.</div></footer>
  </div>
}
