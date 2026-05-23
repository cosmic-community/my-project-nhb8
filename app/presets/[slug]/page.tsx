// app/presets/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getEnhancementPreset, getMetafieldValue } from '@/lib/cosmic'

export default async function PresetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const preset = await getEnhancementPreset(slug)

  if (!preset) {
    notFound()
  }

  const name = getMetafieldValue(preset.metadata?.name) || preset.title
  const description = getMetafieldValue(preset.metadata?.description)
  const instructionPrompt = getMetafieldValue(preset.metadata?.instruction_prompt)
  const intensity = getMetafieldValue(preset.metadata?.intensity_level)
  const samplePreview = preset.metadata?.sample_preview

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link href="/presets" className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors mb-8">
        ← Back to presets
      </Link>

      <div className="mb-8">
        {intensity && (
          <div className="mb-4">
            <span className="text-sm font-medium px-3 py-1 rounded-full bg-accent/90 text-black">
              {intensity} Intensity
            </span>
          </div>
        )}
        <h1 className="text-4xl sm:text-6xl font-bold text-white">{name}</h1>
        {description && (
          <p className="text-muted mt-4 text-lg leading-relaxed max-w-3xl">{description}</p>
        )}
      </div>

      {samplePreview && (
        <div className="bg-surface rounded-xl overflow-hidden border border-surface-light mb-8">
          <div className="aspect-video relative bg-black">
            <img
              src={`${samplePreview.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-full object-cover"
              width="1200"
              height="675"
            />
          </div>
          <div className="px-4 py-3 bg-surface-light border-t border-surface-light">
            <p className="text-xs text-muted uppercase tracking-wider">Sample Preview</p>
          </div>
        </div>
      )}

      {instructionPrompt && (
        <div className="bg-surface rounded-xl border border-surface-light p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span>⚙️</span> Enhancement Instructions
          </h3>
          <div className="bg-background rounded-lg p-4 sm:p-6 border border-surface-light">
            <p className="text-muted leading-relaxed whitespace-pre-line font-mono text-sm">
              {instructionPrompt}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}