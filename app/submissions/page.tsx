import { getPhotoSubmissions } from '@/lib/cosmic'
import SubmissionCard from '@/components/SubmissionCard'

export const metadata = {
  title: 'Photo Submissions | Photo Enhancement Studio',
}

export default async function SubmissionsPage() {
  const submissions = await getPhotoSubmissions()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-white">Photo Submissions</h1>
        <p className="text-muted mt-3 text-lg">Browse all enhanced photo submissions</p>
      </div>

      {submissions.length === 0 ? (
        <div className="text-center py-20 bg-surface rounded-xl border border-surface-light">
          <span className="text-6xl">📷</span>
          <p className="text-muted mt-4">No submissions yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {submissions.map(submission => (
            <SubmissionCard key={submission.id} submission={submission} />
          ))}
        </div>
      )}
    </div>
  )
}