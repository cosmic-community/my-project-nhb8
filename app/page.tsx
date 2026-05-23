import Link from 'next/link'
import { getPhotoSubmissions, getEnhancementPresets } from '@/lib/cosmic'
import SubmissionCard from '@/components/SubmissionCard'
import PresetCard from '@/components/PresetCard'

export default async function HomePage() {
  const [submissions, presets] = await Promise.all([
    getPhotoSubmissions(),
    getEnhancementPresets(),
  ])

  const featuredSubmissions = submissions.slice(0, 4)
  const featuredPresets = presets.slice(0, 3)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm text-accent font-medium">AI-Powered Enhancement</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
              Restore photos to{' '}
              <span className="bg-gradient-to-r from-accent to-amber-300 bg-clip-text text-transparent">
                stunning clarity
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted leading-relaxed max-w-2xl">
              Professional photo enhancement with natural detail, balanced exposure, and authentic colors—preserving every moment as it should be.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/submissions"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-black font-semibold rounded-lg hover:bg-accent-hover transition-colors"
              >
                View Gallery
                <span>→</span>
              </Link>
              <Link
                href="/presets"
                className="inline-flex items-center gap-2 px-6 py-3 bg-surface text-white font-semibold rounded-lg border border-surface-light hover:border-accent/50 transition-colors"
              >
                Browse Presets
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Submissions */}
      {featuredSubmissions.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Recent Submissions</h2>
              <p className="text-muted mt-2">Latest enhanced photos from our studio</p>
            </div>
            <Link href="/submissions" className="text-accent hover:text-accent-hover font-medium hidden sm:inline-flex items-center gap-1">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSubmissions.map(submission => (
              <SubmissionCard key={submission.id} submission={submission} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Presets */}
      {featuredPresets.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Enhancement Presets</h2>
              <p className="text-muted mt-2">Choose the perfect style for your photos</p>
            </div>
            <Link href="/presets" className="text-accent hover:text-accent-hover font-medium hidden sm:inline-flex items-center gap-1">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPresets.map(preset => (
              <PresetCard key={preset.id} preset={preset} />
            ))}
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-surface rounded-2xl border border-surface-light p-8 sm:p-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-accent">{submissions.length}</div>
              <div className="text-muted mt-2">Total Submissions</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-accent">{presets.length}</div>
              <div className="text-muted mt-2">Enhancement Presets</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-accent">100%</div>
              <div className="text-muted mt-2">Natural Results</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}