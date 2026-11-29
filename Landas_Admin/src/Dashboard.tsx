import { useEffect, useState } from 'react'
import TrailMapPanel from './TrailMapPanel.tsx'
import Sidebar from './Sidebar.tsx'

type IconName = 'menu' | 'users' | 'cloud' | 'compass' | 'alert' | 'bell'

const iconPaths: Record<IconName, string[]> = {
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  users: ['M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M10 11a4 4 0 100-8 4 4 0 000 8z', 'M20 21v-2a4 4 0 00-3-3.87', 'M16 3.13a4 4 0 010 7.75'],
  cloud: ['M20 16.2A4.5 4.5 0 0018 7.5h-1.1A7 7 0 104 17h13'],
  compass: ['M12 22a10 10 0 110-20 10 10 0 010 20z', 'M16.2 7.8l-2.8 6.4-5.6 2 2-5.6z'],
  alert: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'M12 8v4', 'M12 16h.01'],
  bell: ['M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9', 'M10 21h4'],
}

function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name].map((path) => <path key={path} d={path} />)}</svg>
}



const TIME_ZONE = 'Asia/Manila'
const dateFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'short', day: 'numeric', year: 'numeric' })
const timeFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit', hour12: true })


function LiveClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <time dateTime={now.toISOString()} className="whitespace-nowrap text-[12px] tabular-nums text-[#4f6158]">
      <span className="hidden lg:inline">{dateFormat.format(now)}</span>
      <span className="mx-1.5 hidden text-[#a7b3ac] lg:inline">·</span>
      <span>{timeFormat.format(now)}</span>
    </time>
  )
}



type CurrentUser = { name: string; role: string }


function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

const kpis = [
  { title: 'Active Hikers', value: '142', icon: 'users' as const, tone: 'emerald', note: 'Across monitored trails' },
  { title: 'Summit Weather', value: '21°C', icon: 'cloud' as const, tone: 'amber', badge: 'Rain Advisory', note: 'Mt. Megatong summit' },
  { title: 'Nearest Tremor', value: 'M 2.4', icon: 'compass' as const, tone: 'orange', badge: '18 km NE', note: 'Regional sample · 24h' },
  { title: 'Incident Reports', value: '2', icon: 'alert' as const, tone: 'red', note: 'Open for ranger review' },
]

export default function Dashboard() {
  const [collapsed, setCollapsed] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('Command Monitor')

  
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null)


  void setCurrentUser 

  const initials = currentUser ? getInitials(currentUser.name) : ''
  const role = currentUser?.role ?? 'Admin'

  const handleNavigation = (label: string) => {
    if (label === 'Active Hikers') {
      window.location.assign('/active-hikers')
      return
    }
    if (label === 'Profile') {
      window.location.assign('/profile')
      return
    }
    if (label === 'Settings') {
      window.location.assign('/settings')
      return
    }
    if (label === 'Command Monitor') window.scrollTo({ top: 0, behavior: 'smooth' })
    setActiveNav(label)
    setSidebarOpen(false)
  }

  const tones = {
    emerald: { card: 'border-[#d7efdf] bg-[#ECFDF5]', icon: 'bg-white/80 text-[#059669]', badge: 'bg-[#e2f6e9] text-[#14814d]' },
    amber: { card: 'border-[#f2e5c7] bg-[#FFFBF2]', icon: 'bg-[#FFF2D8] text-[#B7791F]', badge: 'bg-[#FEF3C7] text-[#A16207]' },
    orange: { card: 'border-[#f4dfcc] bg-[#FFFAF5]', icon: 'bg-[#FFF0E1] text-[#C87832]', badge: 'bg-[#FFF0E1] text-[#B9652D]' },
    red: { card: 'border-[#f2dfdc] bg-[#FFF8F7]', icon: 'bg-[#FCE9E6] text-[#C15B50]', badge: 'bg-[#FCE9E6] text-[#B94E45]' },
  }

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#19332a] md:flex">
      <Sidebar
        variant="monitoring"
        activeNav={activeNav}
        collapsed={collapsed}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSelect={handleNavigation}
      />

      <div className="min-h-screen min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between gap-3 border-b border-[#e9efeb] bg-white/95 px-4 backdrop-blur md:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" className="grid size-9 shrink-0 place-items-center rounded-lg text-[#66776d] transition-colors hover:bg-[#f4f8f5] hover:text-[#059669]" aria-label="Toggle navigation" onClick={() => {
              if (window.matchMedia('(min-width: 768px)').matches) setCollapsed((value) => !value)
              else setSidebarOpen(true)
            }}><Icon name="menu" className="size-5" /></button>
            <div className="min-w-0">
              <h1 className="truncate text-[17px] font-bold tracking-[-0.02em] text-[#263b30] sm:text-[19px]">LANDAS Live Safety &amp; Hazard Monitor</h1>
              <p className="mt-1 hidden text-[10px] text-[#91a097] sm:block">Command view · Mt. Megatong regional operations</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-[#d6f1e0] bg-[#ECFDF5] px-3 py-1.5 text-[9px] font-semibold text-[#047857] sm:inline-flex"><i className="relative size-2 rounded-full bg-[#10B981] before:absolute before:-inset-1 before:animate-ping before:rounded-full before:bg-[#10B981]/25" />Real-Time Feeds Connected</span>

            {/* Date · Time | Role */}
            <div className="hidden items-center gap-3 sm:flex">
              <span className="h-5 w-px bg-[#dfe6e2]" aria-hidden="true" />
              <LiveClock />
              <span className="h-5 w-px bg-[#dfe6e2]" aria-hidden="true" />
              <span className="text-[12px] font-bold text-[#263b30]">{role}</span>
            </div>

            <button type="button" aria-label="Notifications" className="relative grid size-9 place-items-center rounded-lg text-[#718078] hover:bg-[#f4f8f5] hover:text-[#059669]"><Icon name="bell" className="size-[18px]" /><span className="absolute right-[7px] top-[6px] size-1.5 rounded-full bg-[#10B981] ring-2 ring-white" /></button>

            {/* Avatar shows only when a user is loaded from the backend */}
            {currentUser && initials && (
              <span className="grid size-8 place-items-center rounded-full bg-[#dff4e7] text-[10px] font-bold text-[#267749]" aria-label={currentUser.name} title={currentUser.name}>{initials}</span>
            )}
          </div>
        </header>

        <main className="mx-auto max-w-[1700px] px-4 py-5 md:px-7 md:py-6">
          <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4" aria-label="Safety monitoring key metrics">
            {kpis.map((item) => {
              const tone = tones[item.tone as keyof typeof tones]
              return (
                <article key={item.title} className={`min-h-[116px] rounded-xl border p-3.5 sm:p-4 ${tone.card}`}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[10px] font-medium leading-4 text-[#718078]">{item.title}</p>
                    <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${tone.icon}`}><Icon name={item.icon} className="size-4" /></span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[21px] font-bold leading-none tracking-[-0.04em] text-[#20372b]">{item.value}</p>
                    {item.badge && <span className={`rounded-full px-2 py-1 text-[8px] font-semibold ${tone.badge}`}>{item.badge}</span>}
                  </div>
                  <p className="mt-2 text-[9px] text-[#98a59c]">{item.note}</p>
                </article>
              )
            })}
          </section>

          <section className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)]" aria-label="Multi-map safety monitoring">
            <TrailMapPanel mode="hikers" />
            <div className="space-y-4">
              <TrailMapPanel mode="weather" />
              <TrailMapPanel mode="seismic" />
            </div>
          </section>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6eee8] pt-4 text-[9px] text-[#99a79e]">
            <span>© 2025 LANDAS Admin</span>
            <span>Illustrative map layers and sample telemetry · not an emergency service</span>
          </footer>
        </main>
      </div>
    </div>
  )
}