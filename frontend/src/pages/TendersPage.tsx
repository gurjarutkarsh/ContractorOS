import { useEffect, useState } from 'react'
import { TenderResponse } from '../types'
import { getAllTenders, saveTender, unsaveTender, getSavedTenders } from '../api/tenders'
import TenderCard from '../components/TenderCard'

export default function TendersPage() {
  const [tenders, setTenders] = useState<TenderResponse[]>([])
  const [savedIds, setSavedIds] = useState<Set<number>>(new Set())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [district, setDistrict] = useState('')
  const [contractorClass, setContractorClass] = useState('')
  const [maxCost, setMaxCost] = useState('')

  const loadTenders = async () => {
    setLoading(true)
    setError('')
    try {
      const params: any = {}
      if (district) params.district = district
      if (contractorClass) params.contractorClass = contractorClass
      if (maxCost) params.maxCost = Number(maxCost)

      const data = await getAllTenders(params)
      setTenders(data)
    } catch (err) {
      setError('Failed to load tenders.')
    } finally {
      setLoading(false)
    }
  }

  const loadSavedIds = async () => {
    try {
      const saved = await getSavedTenders()
      setSavedIds(new Set(saved.map((t) => t.id)))
    } catch {
      // silently ignore — not critical for page to function
    }
  }

  useEffect(() => {
    loadTenders()
    loadSavedIds()
  }, [])

  const handleSave = async (tenderId: number) => {
    try {
      await saveTender(tenderId)
      setSavedIds((prev) => new Set(prev).add(tenderId))
    } catch (err) {
      console.error('Failed to save tender', err)
    }
  }

  const handleUnsave = async (tenderId: number) => {
    try {
      await unsaveTender(tenderId)
      setSavedIds((prev) => {
        const next = new Set(prev)
        next.delete(tenderId)
        return next
      })
    } catch (err) {
      console.error('Failed to unsave tender', err)
    }
  }

  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault()
    loadTenders()
  }

  const handleClearFilters = () => {
    setDistrict('')
    setContractorClass('')
    setMaxCost('')
    setTimeout(loadTenders, 0)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">All Tenders</h1>

      <form
        onSubmit={handleApplyFilters}
        className="bg-white border border-gray-200 rounded-xl p-4 mb-6 flex flex-wrap gap-3 items-end"
      >
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">District</label>
          <input
            type="text"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            placeholder="e.g. Bhopal"
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm w-36"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Contractor Class</label>
          <input
            type="text"
            value={contractorClass}
            onChange={(e) => setContractorClass(e.target.value)}
            placeholder="e.g. A"
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm w-28"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">Max Cost (₹)</label>
          <input
            type="number"
            value={maxCost}
            onChange={(e) => setMaxCost(e.target.value)}
            placeholder="e.g. 5000000"
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm w-40"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white text-sm font-medium px-4 py-1.5 rounded-lg hover:bg-blue-700"
        >
          Apply Filters
        </button>

        <button
          type="button"
          onClick={handleClearFilters}
          className="text-sm text-gray-500 hover:underline px-2 py-1.5"
        >
          Clear
        </button>
      </form>

      {loading && <p className="text-gray-500">Loading tenders...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && tenders.length === 0 && (
        <p className="text-gray-500">No tenders found matching your filters.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tenders.map((tender) => (
          <TenderCard
            key={tender.id}
            tender={tender}
            isSaved={savedIds.has(tender.id)}
            onSave={handleSave}
            onUnsave={handleUnsave}
          />
        ))}
      </div>
    </div>
  )
}
