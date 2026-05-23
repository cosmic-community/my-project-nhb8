import { getEnhancementPresets } from '@/lib/cosmic'
import PresetCard from '@/components/PresetCard'

export const metadata = {
  title: 'Enhancement Presets | Photo Enhancement Studio',
}

export default async function PresetsPage() {
  const presets = await getEnhancementPresets()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-white">Enhancement Presets</h1>
        <p className="text-muted mt-3 text-lg">Discover styles tailored for natural, detailed enhancements</p>
      </div>

      {presets.length === 0 ? (
        <div className="text-center py-20 bg-surface rounded-xl border border-surface-light">
          <span className="text-6xl">🎨</span>
          <p className="text-muted mt-4">No presets available yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {presets.map(preset => (
            <PresetCard key={preset.id} preset={preset} />
          ))}
        </div>
      )}
    </div>
  )
}