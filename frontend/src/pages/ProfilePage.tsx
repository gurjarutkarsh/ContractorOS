import { useEffect, useState } from 'react'
import { ContractorProfileResponse } from '../types'
import { getMyProfile, createProfile, updateProfile } from '../api/profile'

export default function ProfilePage() {
  const [profile, setProfile] = useState<ContractorProfileResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const [companyName, setCompanyName] = useState('')
  const [district, setDistrict] = useState('')
  const [contractorClass, setContractorClass] = useState('')
  const [maxTenderValue, setMaxTenderValue] = useState('')

  const loadProfile = async () => {
    setLoading(true)
    try {
      const data = await getMyProfile()
      setProfile(data)
      setCompanyName(data.companyName)
      setDistrict(data.district)
      setContractorClass(data.contractorClass)
      setMaxTenderValue(String(data.maxTenderValue))
    } catch (err: any) {
      if (err.response?.status === 404) {
        setProfile(null)
        setEditing(true)
      } else {
        setError('Failed to load profile.')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProfile()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    const request = {
      companyName,
      district,
      contractorClass,
      maxTenderValue: Number(maxTenderValue),
    }

    try {
      const data = profile
        ? await updateProfile(request)
        : await createProfile(request)
      setProfile(data)
      setEditing(false)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save profile.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="text-gray-500">Loading profile...</p>
  }

  if (editing) {
    return (
      <div className="max-w-lg">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          {profile ? 'Edit Profile' : 'Create Your Contractor Profile'}
        </h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              placeholder="e.g. Bhopal"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contractor Class</label>
            <input
              type="text"
              value={contractorClass}
              onChange={(e) => setContractorClass(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              placeholder="e.g. A, B, C, AA"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Tender Value (₹)</label>
            <input
              type="number"
              value={maxTenderValue}
              onChange={(e) => setMaxTenderValue(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
              placeholder="e.g. 5000000"
              required
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
            {profile && (
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="text-gray-500 text-sm font-medium hover:underline"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="max-w-lg">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
        <button
          onClick={() => setEditing(true)}
          className="text-sm text-blue-600 font-medium hover:underline"
        >
          Edit
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Company Name</span>
          <span className="font-medium text-gray-800">{profile?.companyName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">District</span>
          <span className="font-medium text-gray-800">{profile?.district}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Contractor Class</span>
          <span className="font-medium text-gray-800">{profile?.contractorClass}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Max Tender Value</span>
          <span className="font-medium text-gray-800">
            ₹{profile?.maxTenderValue.toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    </div>
  )
}
