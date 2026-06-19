import { useEffect, useState } from 'react'
import { TenderResponse } from '../types'
import { getAllTenders, createTender, updateTender, deleteTender } from '../api/tenders'
import { getWorkCategories, WorkCategory } from '../api/categories'

interface FormState {
  id: number | null
  tenderRefId: string
  title: string
  department: string
  district: string
  workCategoryId: string
  estimatedCost: string
  emd: string
  startDate: string
  submissionDeadline: string
  contractorClassRequired: string
  sourceUrl: string
  documentUrl: string
}

const emptyForm: FormState = {
  id: null,
  tenderRefId: '',
  title: '',
  department: '',
  district: '',
  workCategoryId: '',
  estimatedCost: '',
  emd: '',
  startDate: '',
  submissionDeadline: '',
  contractorClassRequired: '',
  sourceUrl: '',
  documentUrl: '',
}

export default function AdminTendersPage() {
  const [tenders, setTenders] = useState<TenderResponse[]>([])
  const [categories, setCategories] = useState<WorkCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState<FormState>(emptyForm)

  const loadData = async () => {
    setLoading(true)
    try {
      const [tenderData, categoryData] = await Promise.all([
        getAllTenders(),
        getWorkCategories(),
      ])
      setTenders(tenderData)
      setCategories(categoryData)
    } catch {
      setError('Failed to load data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const openCreateForm = () => {
    setForm(emptyForm)
    setShowForm(true)
  }

  const openEditForm = (tender: TenderResponse) => {
    setForm({
      id: tender.id,
      tenderRefId: tender.tenderRefId,
      title: tender.title,
      department: tender.department,
      district: tender.district,
      workCategoryId: String(tender.workCategoryId),
      estimatedCost: String(tender.estimatedCost),
      emd: String(tender.emd),
      startDate: tender.startDate,
      submissionDeadline: tender.submissionDeadline,
      contractorClassRequired: tender.contractorClassRequired,
      sourceUrl: tender.sourceUrl || '',
      documentUrl: tender.documentUrl || '',
    })
    setShowForm(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this tender? This cannot be undone.')) return
    try {
      await deleteTender(id)
      setTenders((prev) => prev.filter((t) => t.id !== id))
    } catch {
      alert('Failed to delete tender.')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const payload = {
      tenderRefId: form.tenderRefId,
      title: form.title,
      department: form.department,
      district: form.district,
      workCategoryId: Number(form.workCategoryId),
      estimatedCost: Number(form.estimatedCost),
      emd: Number(form.emd),
      startDate: form.startDate,
      submissionDeadline: form.submissionDeadline,
      contractorClassRequired: form.contractorClassRequired,
      sourceUrl: form.sourceUrl || null,
      documentUrl: form.documentUrl || null,
    }

    try {
      if (form.id) {
        const updated = await updateTender(form.id, payload)
        setTenders((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
      } else {
        const created = await createTender(payload)
        setTenders((prev) => [created, ...prev])
      }
      setShowForm(false)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save tender.')
    } finally {
      setSaving(false)
    }
  }

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Manage Tenders</h1>
        <button
          onClick={openCreateForm}
          className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + New Tender
        </button>
      </div>

      {error && !showForm && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-4 py-3 font-medium">Ref ID</th>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">District</th>
                <th className="px-4 py-3 font-medium">Deadline</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tenders.map((tender) => (
                <tr key={tender.id} className="border-t border-gray-100">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{tender.tenderRefId}</td>
                  <td className="px-4 py-3 text-gray-800">{tender.title}</td>
                  <td className="px-4 py-3 text-gray-600">{tender.district}</td>
                  <td className="px-4 py-3 text-gray-600">{tender.submissionDeadline}</td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      onClick={() => openEditForm(tender)}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(tender.id)}
                      className="text-red-600 hover:underline font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              {form.id ? 'Edit Tender' : 'New Tender'}
            </h2>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">Tender Reference ID</label>
                <input
                  value={form.tenderRefId}
                  onChange={(e) => update('tenderRefId', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                  disabled={!!form.id}
                />
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
                <input
                  value={form.title}
                  onChange={(e) => update('title', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Department</label>
                <input
                  value={form.department}
                  onChange={(e) => update('department', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">District</label>
                <input
                  value={form.district}
                  onChange={(e) => update('district', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Work Category</label>
                <select
                  value={form.workCategoryId}
                  onChange={(e) => update('workCategoryId', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Contractor Class Required</label>
                <input
                  value={form.contractorClassRequired}
                  onChange={(e) => update('contractorClassRequired', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  placeholder="e.g. A, B, AA"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Estimated Cost (₹)</label>
                <input
                  type="number"
                  value={form.estimatedCost}
                  onChange={(e) => update('estimatedCost', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">EMD (₹)</label>
                <input
                  type="number"
                  value={form.emd}
                  onChange={(e) => update('emd', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Start Date</label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => update('startDate', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Submission Deadline</label>
                <input
                  type="date"
                  value={form.submissionDeadline}
                  onChange={(e) => update('submissionDeadline', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">Source URL (optional)</label>
                <input
                  value={form.sourceUrl}
                  onChange={(e) => update('sourceUrl', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">Document URL (optional)</label>
                <input
                  value={form.documentUrl}
                  onChange={(e) => update('documentUrl', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <div className="col-span-2 flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : form.id ? 'Update Tender' : 'Create Tender'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-gray-500 text-sm font-medium hover:underline"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
