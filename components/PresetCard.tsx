import Link from 'next/link'
import { EnhancementPreset } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function PresetCard({ preset }: { preset: EnhancementPreset }) {
  const samplePreview = preset.metadata?.sample_preview
  const intensity = getMetafieldValue(preset.metadata?.intensity_level)
  const name = getMetafieldValue(preset.metadata?.name) || preset.title
  const description = getMetafieldValue(preset.metadata?.description)

  return (
    <Link href={`/presets/${preset.slug}`} className="group block">
      <div className="bg-surface rounded-xl overflow-hidden border border-surface-light hover:border-accent/50 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10">
        <div className="aspect-video relative overflow-hidden bg-surface-light">
          {samplePreview ? (
            <img
              src={`${samplePreview.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              width="400"
              height="225"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted">
              <span className="text-4xl">🎨</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {intensity && (
            <div className="absolute bottom-3 left-3">
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-accent/90 text-black">
                {intensity}
              </span>
            </div>
          )}
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors">
            {name}
          </h3>
          {description && (
            <p className="text-sm text-muted mt-2 line-clamp-2">{description}</p>
          )}
        </div>
      </div>
    </Link>
  )
}