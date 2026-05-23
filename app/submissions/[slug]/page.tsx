// app/submissions/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPhotoSubmission, getMetafieldValue } from '@/lib/cosmic'

export default async function SubmissionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const submission = await getPhotoSubmission(slug)

  if (!submission) {
    notFound()
  }

  const originalPhoto = submission.metadata?.original_photo
  const enhancedPhoto = submission.metadata?.enhanced_photo
  const status = getMetafieldValue(submission.metadata?.status)
  const notes = getMetafieldValue(submission.metadata?.notes)
  const presetUsed = submission.metadata?.preset_used
  const title = getMetafieldValue(submission.metadata?.title) || submission.title

  const statusColors: Record<string, string> = {
    'Completed': 'bg-green-500/20 text-green-400 border-green-500/30',
    'Processing': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'Pending': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    'Failed': 'bg-red-500/20 text-red-400 border-red-500/30',
  }
  const statusClass = statusColors[status] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link href="/submissions" className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors mb-8">
        ← Back to submissions
      </Link>

      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {status && (
            <span className={`text-sm font-medium px-3 py-1 rounded-full border ${statusClass}`}>
              {status}
            </span>
          )}
          {presetUsed && (
            <Link
              href={`/presets/${presetUsed.slug}`}
              className="text-sm font-medium px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors"
            >
              {presetUsed.title}
            </Link>
          )}
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-white">{title}</h1>
      </div>

      {/* Before/After Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {originalPhoto && (
          <div className="bg-surface rounded-xl overflow-hidden border border-surface-light">
            <div className="bg-surface-light px-4 py-3 border-b border-surface-light">
              <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Original</h3>
            </div>
            <div className="aspect-[3/4] relative bg-black">
              <img
                src={`${originalPhoto.imgix_url}?w=1200&h=1600&fit=crop&auto=format,compress`}
                alt="Original photo"
                className="w-full h-full object-contain"
                width="600"
                height="800"
              />
            </div>
          </div>
        )}
        {enhancedPhoto && (
          <div className="bg-surface rounded-xl overflow-hidden border border-accent/30">
            <div className="bg-accent/10 px-4 py-3 border-b border-accent/20">
              <h3 className="text-sm font-semibold text-accent uppercase tracking-wider">Enhanced</h3>
            </div>
            <div className="aspect-[3/4] relative bg-black">
              <img
                src={`${enhancedPhoto.imgix_url}?w=1200&h=1600&fit=crop&auto=format,compress`}
                alt="Enhanced photo"
                className="w-full h-full object-contain"
                width="600"
                height="800"
              />
            </div>
          </div>
        )}
      </div>

      {/* Notes */}
      {notes && (
        <div className="bg-surface rounded-xl border border-surface-light p-6 sm:p-8 mb-8">
          <h3 className="text-lg font-semibold text-white mb-3">Enhancement Notes</h3>
          <p className="text-muted leading-relaxed whitespace-pre-line">{notes}</p>
        </div>
      )}

      {/* Preset Info */}
      {presetUsed && (
        <div className="bg-surface rounded-xl border border-surface-light p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-white mb-3">Preset Applied</h3>
          <Link href={`/presets/${presetUsed.slug}`} className="inline-block group">
            <div className="text-2xl font-bold text-white group-hover:text-accent transition-colors">
              {presetUsed.title}
            </div>
            {presetUsed.metadata?.description && (
              <p className="text-muted mt-2">{getMetafieldValue(presetUsed.metadata.description)}</p>
            )}
          </Link>
        </div>
      )}
    </div>
  )
}