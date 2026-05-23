import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-surface-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">📸</span>
            <span className="text-xl font-bold text-white group-hover:text-accent transition-colors">
              Photo Enhancement Studio
            </span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/submissions" className="text-sm font-medium text-muted hover:text-white transition-colors">
              Submissions
            </Link>
            <Link href="/presets" className="text-sm font-medium text-muted hover:text-white transition-colors">
              Presets
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}