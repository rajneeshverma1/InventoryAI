import { StickyNav } from '@/components/StickyNav'
import { ArzuleHero } from '@/components/ArzuleHero'
import { DashboardPreview } from '@/components/DashboardPreview'

export default function Home() {
  return (
    <>
      <StickyNav />
      <main className="min-h-screen bg-slate-900 relative overflow-hidden">
        {/* Content */}
        <div className="relative z-10">
          <ArzuleHero />
          <DashboardPreview />
        </div>

        {/* Bottom Spacing */}
        <div className="h-32" />
      </main>
    </>
  )
}
