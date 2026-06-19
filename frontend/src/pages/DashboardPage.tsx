import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getRecommendedTenders, getSavedTenders, getExpiringSoon } from '../api/tenders'

interface Stats {
  recommended: number
  saved: number
  expiringSoon: number
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [recommended, saved, expiringSoon] = await Promise.all([
          getRecommendedTenders(),
          getSavedTenders(),
          getExpiringSoon(7),
        ])
        setStats({
          recommended: recommended.length,
          saved: saved.length,
          expiringSoon: expiringSoon.length,
        })
      } catch (err) {
        console.error('Failed to load dashboard stats', err)
      } finally {
        setLoading(false)
      }
    }
    loadStats()
  }, [])

  const statCard = (label: string, value: number, to: string, color: string) => (
    <Link
      to={to}
      className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
    >
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className={`text-3xl font-bold ${color}`}>{loading ? '–' : value}</p>
    </Link>
  )

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        Welcome back, {user?.email}
      </h1>
      <p className="text-gray-500 mb-6">Here's what's happening with your tenders.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCard('Recommended for You', stats?.recommended ?? 0, '/tenders', 'text-blue-600')}
        {statCard('Saved Tenders', stats?.saved ?? 0, '/saved-tenders', 'text-green-600')}
        {statCard('Expiring in 7 Days', stats?.expiringSoon ?? 0, '/tenders', 'text-orange-600')}
      </div>
    </div>
  )
}
