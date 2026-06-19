import { TenderResponse } from '../types'

interface TenderCardProps {
  tender: TenderResponse
  matchScore?: number
  isSaved?: boolean
  onSave?: (tenderId: number) => void
  onUnsave?: (tenderId: number) => void
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const scoreColor = (score: number) => {
  if (score >= 60) return 'bg-green-100 text-green-700'
  if (score >= 30) return 'bg-yellow-100 text-yellow-700'
  return 'bg-gray-100 text-gray-600'
}

export default function TenderCard({
  tender,
  matchScore,
  isSaved,
  onSave,
  onUnsave,
}: TenderCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-mono text-gray-400">{tender.tenderRefId}</span>
        {matchScore !== undefined && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${scoreColor(matchScore)}`}>
            {matchScore}% match
          </span>
        )}
      </div>

      <h3 className="font-semibold text-gray-800 mb-2 leading-snug">
        {tender.title}
      </h3>

      <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
        <div><span className="text-gray-400">District:</span> {tender.district}</div>
        <div><span className="text-gray-400">Class:</span> {tender.contractorClassRequired}</div>
        <div><span className="text-gray-400">Category:</span> {tender.workCategoryName}</div>
        <div><span className="text-gray-400">Dept:</span> {tender.department}</div>
      </div>

      <div className="flex justify-between items-center mb-3 text-sm">
        <span className="font-medium text-gray-800">
          {formatCurrency(tender.estimatedCost)}
        </span>
        <span className="text-gray-500">
          EMD: {formatCurrency(tender.emd)}
        </span>
      </div>

      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-500">
          Deadline: <span className="font-medium text-gray-700">{formatDate(tender.submissionDeadline)}</span>
        </span>

        {isSaved ? (
          <button
            onClick={() => onUnsave?.(tender.id)}
            className="text-xs font-medium text-red-600 hover:underline"
          >
            Unsave
          </button>
        ) : (
          <button
            onClick={() => onSave?.(tender.id)}
            className="text-xs font-medium text-blue-600 hover:underline"
          >
            Save
          </button>
        )}
      </div>
    </div>
  )
}
