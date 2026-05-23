import Link from 'next/link'
import { PhotoSubmission } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function SubmissionCard({ submission }: { submission: PhotoSubmission }) {
  const enhancedPhoto = submission.metadata?.enhanced_photo
  const originalPhoto = submission.metadata?.original_photo
  const status = getMetafieldValue(submission.metadata?.status)
  const displayImage = enhancedPhoto || originalPhoto

  const statusColors: Record<string, string> = {
    'Completed': 'bg-green-500/20 text-green-400 border-green-500/30',
    'Processing': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'Pending': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'Failed': 'bg-red-500/20 text-red-400 border-red-500/30',
  }

  const statusClass = statusColors[status] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'

  return (
    <Link href={`/submissions/${submission.slug}`} className="group block">
      <div className="bg-surface rounded-xl overflow-hidden border border-surface-light hover:border-accent/50 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10">
        <div className="aspect-[4/5] relative overflow-hidden bg-surface-light">
          {displayImage ? (
            <img
              src={`${displayImage.imgix_url}?w=800&h=1000&fit=crop&auto=format,compress`}
              alt={submission.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              width="400"
              height="500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted">
              <span className="text-4xl">📷</span>
            </div>
          )}
          {status && (
            <div className="absolute top-3 right-3">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${statusClass}`}>
                {status}
              </span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-base font-semibold text-white group-hover:text-accent transition-colors line-clamp-1">
            {getMetafieldValue(submission.metadata?.title) || submission.title}
          </h3>
          {submission.metadata?.preset_used && (
            <p className="text-sm text-muted mt-1 line-clamp-1">
              {submission.metadata.preset_used.title}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}