import { useEffect, useState } from 'react'
import { TenderResponse } from '../types'
import { getSavedTenders, unsaveTender } from '../api/tenders'
import TenderCard from '../components/TenderCard'

export default function SavedTendersPage() {
  const [tenders, setTenders] = useState<TenderResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadSaved = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getSavedTenders()
      setTenders(data)
    } catch {
      setError('Failed to load saved tenders.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSaved()
  }, [])

  const handleUnsave = async (tenderId: number) => {
    try {
      await unsaveTender(tenderId)
      setTenders((prev) => prev.filter((t) => t.id !== tenderId))
    } catch (err) {
      console.error('Failed to unsave tender', err)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Saved Tenders</h1>

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && tenders.length === 0 && (
        <p className="text-gray-500">
          You haven't saved any tenders yet. Browse{' '}
          <a href="/tenders" className="text-blue-600 hover:underline">all tenders</a> to save some.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tenders.map((tender) => (
          <TenderCard
            key={tender.id}
            tender={tender}
            isSaved={true}
            onUnsave={handleUnsave}
          />
        ))}
      </div>
    </div>
  )
}
