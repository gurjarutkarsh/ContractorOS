import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navLink = (to: string, label: string) => {
    const isActive = location.pathname === to
    return (
      <Link
        to={to}
        className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
          isActive
            ? 'bg-blue-100 text-blue-700'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        {label}
      </Link>
    )
  }

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-lg font-bold text-blue-700">Contractor OS</span>
          <div className="flex gap-1">
            {navLink('/dashboard', 'Dashboard')}
            {navLink('/tenders', 'Tenders')}
            {navLink('/saved-tenders', 'Saved')}
            {navLink('/profile', 'Profile')}
            {user?.role === 'ADMIN' && navLink('/admin/tenders', 'Admin')}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">{user?.email}</span>
          <button
            onClick={handleLogout}
            className="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}
