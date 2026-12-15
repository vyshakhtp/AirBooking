import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FaPlane, FaSignOutAlt, FaUserCircle } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth()
  const navigate = useNavigate()
  const signOut = () => { logout(); navigate('/login') }

  return (
    <nav className="navbar navbar-expand-lg app-navbar">
      <div className="container">
        <Link className="navbar-brand brand" to={isAuthenticated ? '/dashboard' : '/'}>
          <span className="brand-icon"><FaPlane /></span> Air<span>Booking</span>
        </Link>
        <button className="navbar-toggler custom-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          {isAuthenticated && <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <NavLink className="nav-link" to="/dashboard">Dashboard</NavLink>
            <NavLink className="nav-link" to="/flights">Find flights</NavLink>
            <NavLink className="nav-link" to="/my-trips">My trips</NavLink>
            {isAdmin && <NavLink className="nav-link" to="/admin">Admin</NavLink>}
            <span className="nav-user"><FaUserCircle /> {user?.username || 'Account'}</span>
            <button className="btn btn-outline-light btn-sm" onClick={signOut}><FaSignOutAlt className="me-1" /> Logout</button>
          </div>}
          {!isAuthenticated && <div className="navbar-nav ms-auto gap-lg-3">
            <NavLink className="nav-link" to="/login">Login</NavLink>
            <NavLink className="btn btn-primary btn-sm px-3" to="/register">Create account</NavLink>
          </div>}
        </div>
      </div>
    </nav>
  )
}
