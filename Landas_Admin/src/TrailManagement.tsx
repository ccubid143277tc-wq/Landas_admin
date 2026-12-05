import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import Sidebar from './Sidebar.tsx'


type IconName = 'menu' | 'bell' | 'plus' | 'check' | 'warning' | 'ban' | 'users' | 'clock' | 'route' | 'x' | 'pin' | 'trend' | 'link'

const iconPaths: Record<IconName, string[]> = {
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  bell: ['M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9', 'M10 21h4'],
  plus: ['M12 5v14', 'M5 12h14'],
  check: ['M20 6L9 17l-5-5'],
  warning: ['M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z', 'M12 9v4', 'M12 17h.01'],
  ban: ['M12 22a10 10 0 110-20 10 10 0 010 20z', 'M4.9 4.9l14.2 14.2'],
  users: ['M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M10 11a4 4 0 100-8 4 4 0 000 8z', 'M20 21v-2a4 4 0 00-3-3.87', 'M16 3.13a4 4 0 010 7.75'],
  clock: ['M12 22a10 10 0 110-20 10 10 0 010 20z', 'M12 6v6l4 2'],
  route: ['M6 20a2 2 0 100-4 2 2 0 000 4z', 'M18 8a2 2 0 100-4 2 2 0 000 4z', 'M8 18h6.5a3.5 3.5 0 000-7h-5a3.5 3.5 0 010-7H16'],
  x: ['M18 6L6 18', 'M6 6l12 12'],
  pin: ['M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z', 'M12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z'],
  trend: ['M3 17l6-6 4 4 8-8', 'M15 7h6v6'],
  link: ['M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7', 'M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7'],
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



type TrailStatus = 'Open' | 'Restricted' | 'Closed'


type Checkpoint = {
  id: string
  name: string
  km: number 
  elevation: number 
  sectionStatus: TrailStatus
  sectionNote: string
  hikersNow: number 
}

type TrailInfo = {
  name: string
  difficulty: 'Easy' | 'Moderate' | 'Hard'
  status: TrailStatus
  statusNote: string
  maxHikers: number
  guideRequired: boolean
  estHours: number
  description: string
}

const STATUSES: TrailStatus[] = ['Open', 'Restricted', 'Closed']


const sampleTrail: TrailInfo = {
  name: 'Mt. Megatong Trail',
  difficulty: 'Hard',
  status: 'Restricted',
  statusNote: 'Detour in effect at Km 3 because of a fallen tree. Hikers must be with an accredited guide until it is cleared.',
  maxHikers: 150,
  guideRequired: true,
  estHours: 7,
  description: 'The only registered route to the Mt. Megatong summit. It climbs through pine forest and mossy forest, passes Waterfall Camp and Camp 2, then follows an exposed ridge to the top.',
}

const sampleCheckpoints: Checkpoint[] = [
  { id: 'cp1', name: 'Trailhead', km: 0, elevation: 820, sectionStatus: 'Open', sectionNote: '', hikersNow: 0 },
  { id: 'cp2', name: 'Fern Gully', km: 0.9, elevation: 870, sectionStatus: 'Open', sectionNote: '', hikersNow: 14 },
  { id: 'cp3', name: 'Pine Loop Junction', km: 1.8, elevation: 960, sectionStatus: 'Open', sectionNote: '', hikersNow: 18 },
  { id: 'cp4', name: 'Mossy Forest Section', km: 3.0, elevation: 1180, sectionStatus: 'Restricted', sectionNote: 'Fallen tree at Km 3. Use the steep side path. Guide required.', hikersNow: 22 },
  { id: 'cp5', name: 'Waterfall Camp', km: 4.0, elevation: 1340, sectionStatus: 'Open', sectionNote: 'Footbridge repair planned for Dec 8.', hikersNow: 19 },
  { id: 'cp6', name: 'Camp 2', km: 4.8, elevation: 1480, sectionStatus: 'Open', sectionNote: '', hikersNow: 24 },
  { id: 'cp7', name: 'Ridge Viewpoint', km: 6.0, elevation: 1720, sectionStatus: 'Open', sectionNote: '', hikersNow: 17 },
  { id: 'cp8', name: 'Summit Approach', km: 7.3, elevation: 1900, sectionStatus: 'Open', sectionNote: '', hikersNow: 12 },
  { id: 'cp9', name: 'Summit', km: 8.4, elevation: 1970, sectionStatus: 'Open', sectionNote: '', hikersNow: 16 },
]


const LINKED = { openIncidents: 1, activeProjects: 1 }



const statusStyles: Record<TrailStatus, { pill: string; dot: string; stroke: string; select: string }> = {
  Open: { pill: 'bg-[#ECFDF5] text-[#047857] border-[#d6f1e0]', dot: 'bg-[#10B981]', stroke: '#10B981', select: 'border-[#d6f1e0] bg-[#ECFDF5] text-[#047857]' },
  Restricted: { pill: 'bg-[#FFFBF2] text-[#A16207] border-[#f2e5c7]', dot: 'bg-[#E0A63A]', stroke: '#E0A63A', select: 'border-[#f2e5c7] bg-[#FFFBF2] text-[#A16207]' },
  Closed: { pill: 'bg-[#FFF8F7] text-[#B94E45] border-[#f2dfdc]', dot: 'bg-[#E0675A]', stroke: '#E0675A', select: 'border-[#f2dfdc] bg-[#FFF8F7] text-[#B94E45]' },
}

function StatusBadge({ status }: { status: TrailStatus }) {
  const style = statusStyles[status]
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.pill}`}>
      <i className={`size-1.5 rounded-full ${style.dot}`} />{status}
    </span>
  )
}

function formatHours(hours: number) {
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  return m === 0 ? `${h} hr` : h === 0 ? `${m} min` : `${h} hr ${m} min`
}

const round1 = (n: number) => Math.round(n * 10) / 10


function capacityTone(current: number, max: number) {
  const ratio = max > 0 ? current / max : 0
  if (ratio >= 1) return { bar: 'bg-[#E0675A]', text: 'text-[#B94E45]', label: 'Full' }
  if (ratio >= 0.85) return { bar: 'bg-[#E0A63A]', text: 'text-[#A16207]', label: 'Almost full' }
  return { bar: 'bg-[#10B981]', text: 'text-[#047857]', label: '' }
}

function CapacityBar({ current, max }: { current: number; max: number }) {
  const tone = capacityTone(current, max)
  const pct = max > 0 ? Math.min(100, Math.round((current / max) * 100)) : 0
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-[11px]">
        <span className="text-[#7d8c83]">{current} / {max} hikers</span>
        <span className={`font-semibold ${tone.text}`}>{tone.label || `${pct}%`}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#eef3ef]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Trail capacity">
        <div className={`h-full rounded-full transition-all ${tone.bar}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}



function RouteProfile({ checkpoints, hovered }: { checkpoints: Checkpoint[]; hovered: number | null }) {
  if (checkpoints.length < 2) {
    return <p className="rounded-lg bg-[#f8fbf9] p-4 text-[12px] text-[#98a59c]">Add at least 2 checkpoints to see the route profile.</p>
  }
  const W = 640, H = 240, padX = 46, padTop = 30, padBottom = 76
  const maxKm = Math.max(checkpoints[checkpoints.length - 1].km, 0.1)
  const elevations = checkpoints.map((c) => c.elevation)
  const minE = Math.min(...elevations)
  const range = Math.max(Math.max(...elevations) - minE, 1)
  const x = (km: number) => padX + (km / maxKm) * (W - padX * 2)
  const y = (e: number) => padTop + (1 - (e - minE) / range) * (H - padTop - padBottom)
  const pts = checkpoints.map((c) => ({ px: x(c.km), py: y(c.elevation) }))
  const baseY = H - padBottom
  const area = `${pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.px.toFixed(1)} ${p.py.toFixed(1)}`).join(' ')} L${pts[pts.length - 1].px.toFixed(1)} ${baseY} L${pts[0].px.toFixed(1)} ${baseY} Z`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Elevation profile of the trail, colored by section status">
      <path d={area} fill="#10B981" opacity=".08" />
      <line x1={padX} y1={baseY} x2={W - padX} y2={baseY} stroke="#e2e9e5" />
      {pts.slice(1).map((p, i) => {
        const prev = pts[i]
        const status = checkpoints[i + 1].sectionStatus
        const active = hovered === i + 1
        return (
          <line key={checkpoints[i + 1].id} x1={prev.px} y1={prev.py} x2={p.px} y2={p.py} stroke={statusStyles[status].stroke}
            strokeWidth={active ? 7 : 4} strokeLinecap="round" strokeDasharray={status === 'Closed' ? '2 7' : undefined} opacity={hovered !== null && !active ? 0.45 : 1} />
        )
      })}
      {pts.map((p, i) => (
        <g key={checkpoints[i].id}>
          <circle cx={p.px} cy={p.py} r="4.5" fill="#fff" stroke="#059669" strokeWidth="2" />
          <text x={p.px} y={p.py - 10} textAnchor="middle" fontSize="10" fontWeight="600" fill="#4f6158">{checkpoints[i].elevation}m</text>
          <text x={p.px} y={baseY + 16} textAnchor="end" fontSize="10.5" fill="#6f7f75" transform={`rotate(-35 ${p.px} ${baseY + 16})`}>{checkpoints[i].name}</text>
        </g>
      ))}
    </svg>
  )
}



const emptyForm = { name: '', km: 0, elevation: 0 }

export default function TrailManagement() {
  const [collapsed, setCollapsed] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [trail, setTrail] = useState<TrailInfo>(sampleTrail)
  const [checkpoints, setCheckpoints] = useState<Checkpoint[]>(sampleCheckpoints)
  const [hovered, setHovered] = useState<number | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)

 
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setFormOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const stats = useMemo(() => {
    const distance = checkpoints.length ? checkpoints[checkpoints.length - 1].km : 0
    const gain = checkpoints.slice(1).reduce((sum, c, i) => sum + Math.max(0, c.elevation - checkpoints[i].elevation), 0)
    const highest = checkpoints.length ? Math.max(...checkpoints.map((c) => c.elevation)) : 0
    const hikers = checkpoints.reduce((sum, c) => sum + c.hikersNow, 0)
    const sections = Math.max(0, checkpoints.length - 1)
    const alerts = checkpoints.slice(1).filter((c) => c.sectionStatus !== 'Open').length
    return { distance, gain, highest, hikers, sections, alerts }
  }, [checkpoints])

 
  const updateTrail = (change: Partial<TrailInfo>) => setTrail((current) => ({ ...current, ...change }))
  const updateCheckpoint = (id: string, change: Partial<Checkpoint>) =>
    setCheckpoints((list) => list.map((c) => (c.id === id ? { ...c, ...change } : c)))

  const removeCheckpoint = (checkpoint: Checkpoint) => {
    if (!window.confirm(`Remove checkpoint "${checkpoint.name}"? The sections before and after it will be joined.`)) return
    
    setCheckpoints((list) => list.filter((c) => c.id !== checkpoint.id))
    setHovered(null)
  }

  const submitCheckpoint = (event: FormEvent) => {
    event.preventDefault()
    const newCheckpoint: Checkpoint = {
      id: `cp${Date.now()}`,
      name: form.name.trim(),
      km: form.km,
      elevation: form.elevation,
      sectionStatus: 'Open',
      sectionNote: '',
      hikersNow: 0,
    }
    
    setCheckpoints((list) => [...list, newCheckpoint].sort((a, b) => a.km - b.km))
    setForm(emptyForm)
    setFormOpen(false)
  }

  const tone = capacityTone(stats.hikers, trail.maxHikers)
  const statusNote: Record<TrailStatus, string> = { Open: 'Ready for hikers', Restricted: 'Guide or detour required', Closed: 'No hikers allowed' }
  const statusCard: Record<TrailStatus, { card: string; iconBox: string; icon: IconName }> = {
    Open: { card: 'border-[#d7efdf] bg-[#ECFDF5]', iconBox: 'bg-white/80 text-[#059669]', icon: 'check' },
    Restricted: { card: 'border-[#f2e5c7] bg-[#FFFBF2]', iconBox: 'bg-[#FFF2D8] text-[#B7791F]', icon: 'warning' },
    Closed: { card: 'border-[#f2dfdc] bg-[#FFF8F7]', iconBox: 'bg-[#FCE9E6] text-[#C15B50]', icon: 'ban' },
  }

  const summary = [
    { label: 'Trail Status', value: trail.status, note: statusNote[trail.status], icon: statusCard[trail.status].icon, card: statusCard[trail.status].card, iconBox: statusCard[trail.status].iconBox },
    { label: 'Hikers on Trail', value: `${stats.hikers}`, note: `${tone.label || 'Within capacity'} · max ${trail.maxHikers}`, icon: 'users' as const, card: 'border-[#e6eee8] bg-white', iconBox: 'bg-[#f1f4f2] text-[#5f6f66]' },
    { label: 'Section Alerts', value: `${stats.alerts} of ${stats.sections}`, note: 'Restricted or closed sections', icon: 'route' as const, card: stats.alerts > 0 ? 'border-[#f4dfcc] bg-[#FFFAF5]' : 'border-[#e6eee8] bg-white', iconBox: stats.alerts > 0 ? 'bg-[#FFF0E1] text-[#C87832]' : 'bg-[#f1f4f2] text-[#5f6f66]' },
    { label: 'Linked Work', value: `${LINKED.openIncidents} incident`, note: `${LINKED.activeProjects} active project`, icon: 'link' as const, card: 'border-[#e0e5fb] bg-[#F7F8FF]', iconBox: 'bg-[#EEF2FF] text-[#4F46E5]' },
  ]

  const inputClass = 'h-10 w-full rounded-lg border border-[#e2e9e5] bg-white px-3 text-[13px] text-[#263b30] outline-none transition-colors placeholder:text-[#a5b1aa] focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/15'
  const labelClass = 'mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]'
  const sectionTitle = 'text-[10px] font-bold uppercase tracking-[0.1em] text-[#a2b1a7]'

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#19332a] md:flex">
      <Sidebar
        variant="monitoring"
        activeNav="Trail Management"
        collapsed={collapsed}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSelect={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen min-w-0 flex-1">
        
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between gap-3 border-b border-[#e9efeb] bg-white/95 px-4 backdrop-blur md:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" className="grid size-9 shrink-0 place-items-center rounded-lg text-[#66776d] transition-colors hover:bg-[#f4f8f5] hover:text-[#059669]" aria-label="Toggle navigation" onClick={() => {
              if (window.matchMedia('(min-width: 768px)').matches) setCollapsed((value) => !value)
              else setSidebarOpen(true)
            }}><Icon name="menu" className="size-5" /></button>
            <div className="min-w-0">
              <h1 className="truncate text-[17px] font-bold tracking-[-0.02em] text-[#263b30] sm:text-[19px]">Trail Management</h1>
              <p className="mt-1 hidden text-[10px] text-[#91a097] sm:block">{trail.name} · status, capacity &amp; checkpoints</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-3 sm:flex">
              <LiveClock />
              <span className="h-5 w-px bg-[#dfe6e2]" aria-hidden="true" />
              <span className="text-[12px] font-bold text-[#263b30]">Admin</span>
            </div>
            <button type="button" aria-label="Notifications" className="relative grid size-9 place-items-center rounded-lg text-[#718078] hover:bg-[#f4f8f5] hover:text-[#059669]"><Icon name="bell" className="size-[18px]" /><span className="absolute right-[7px] top-[6px] size-1.5 rounded-full bg-[#10B981] ring-2 ring-white" /></button>
          </div>
        </header>

        <main className="mx-auto max-w-[1700px] px-4 py-5 md:px-7 md:py-6">
          
          <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4" aria-label="Trail summary">
            {summary.map((item) => (
              <article key={item.label} className={`min-h-[104px] rounded-xl border p-3.5 sm:p-4 ${item.card}`}>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[11px] font-medium text-[#718078]">{item.label}</p>
                  <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${item.iconBox}`}><Icon name={item.icon} className="size-4" /></span>
                </div>
                <p className="mt-1 truncate text-[22px] font-bold leading-none tracking-[-0.04em] text-[#20372b]">{item.value}</p>
                <p className="mt-2 text-[10px] text-[#98a59c]">{item.note}</p>
              </article>
            ))}
          </section>

          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
           
            <div className="min-w-0 space-y-5">
              <section className="rounded-xl border border-[#e6eee8] bg-white p-4 sm:p-5" aria-label="Route overview">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-[14px] font-semibold text-[#2b4034]">Route overview</h2>
                    <p className="mt-1 text-[11px] text-[#96a39a]">Each colored line is one section. Restricted and closed sections stand out.</p>
                  </div>
                  <div className="flex items-center gap-3 text-[10.5px] text-[#718078]">
                    {STATUSES.map((s) => <span key={s} className="flex items-center gap-1.5"><i className={`size-2 rounded-full ${statusStyles[s].dot}`} />{s}</span>)}
                  </div>
                </div>

                <div className="mt-3"><RouteProfile checkpoints={checkpoints} hovered={hovered} /></div>

                <dl className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { icon: 'route' as const, label: 'Distance', value: `${round1(stats.distance)} km` },
                    { icon: 'trend' as const, label: 'Elevation gain', value: `${Math.round(stats.gain)} m` },
                    { icon: 'pin' as const, label: 'Highest point', value: `${stats.highest} m` },
                    { icon: 'clock' as const, label: 'Est. time', value: formatHours(trail.estHours) },
                  ].map((row) => (
                    <div key={row.label} className="rounded-lg bg-[#f8fbf9] p-3">
                      <dt className="flex items-center gap-1.5 text-[10.5px] text-[#98a59c]"><Icon name={row.icon} className="size-3.5" />{row.label}</dt>
                      <dd className="mt-1 text-[14px] font-semibold text-[#263b30]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="rounded-xl border border-[#e6eee8] bg-white" aria-label="Trail sections">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eef3ef] p-4 sm:p-5">
                  <div>
                    <h2 className="text-[14px] font-semibold text-[#2b4034]">Sections &amp; checkpoints</h2>
                    <p className="mt-1 text-[11px] text-[#96a39a]">Close or restrict only the part of the trail that is unsafe.</p>
                  </div>
                  <button type="button" onClick={() => setFormOpen(true)} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#047857]">
                    <Icon name="plus" className="size-4" />Add checkpoint
                  </button>
                </div>

                {checkpoints.length < 2 ? (
                  <p className="px-4 py-12 text-center text-[12px] text-[#98a59c]">No sections yet. Add checkpoints to build the trail.</p>
                ) : (
                  <ul className="grid gap-2 p-3 sm:p-4">
                    {checkpoints.slice(1).map((cp, i) => {
                      const prev = checkpoints[i]
                      const gain = Math.max(0, cp.elevation - prev.elevation)
                      const notOpen = cp.sectionStatus !== 'Open'
                      return (
                        <li key={cp.id} onMouseEnter={() => setHovered(i + 1)} onMouseLeave={() => setHovered(null)}
                          className={`rounded-xl border p-3.5 transition-colors ${hovered === i + 1 ? 'border-[#bfe5cd] bg-[#f8fbf9]' : 'border-[#edf2ee]'}`}>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold text-[#263b30]">{prev.name} <span className="font-normal text-[#a2b1a7]">→</span> {cp.name}</p>
                              <p className="mt-0.5 text-[11px] tabular-nums text-[#98a59c]">Km {prev.km}–{cp.km} · {round1(cp.km - prev.km)} km · {gain > 0 ? `+${gain}` : '0'} m · {cp.elevation} m at {cp.name}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#f3f7f4] px-2 py-1 text-[10.5px] font-medium text-[#5b6b62]" title="Hikers in this section"><Icon name="users" className="size-3" />{cp.hikersNow}</span>
                              <select value={cp.sectionStatus} onChange={(e) => updateCheckpoint(cp.id, { sectionStatus: e.target.value as TrailStatus })} aria-label={`Status of section to ${cp.name}`}
                                className={`h-8 cursor-pointer rounded-lg border px-2 text-[11.5px] font-semibold outline-none ${statusStyles[cp.sectionStatus].select}`}>
                                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                              </select>
                              <button type="button" onClick={() => removeCheckpoint(cp)} className="grid size-8 place-items-center rounded-lg text-[#a2b1a7] hover:bg-[#FFF8F7] hover:text-[#B94E45]" aria-label={`Remove checkpoint ${cp.name}`} title="Remove checkpoint"><Icon name="x" className="size-4" /></button>
                            </div>
                          </div>

                          {(notOpen || cp.sectionNote) && (
                            <input value={cp.sectionNote} onChange={(e) => updateCheckpoint(cp.id, { sectionNote: e.target.value })} placeholder={notOpen ? 'Why is this section restricted or closed?' : 'Note'}
                              className={`${inputClass} mt-3 h-9 text-[12px]`} aria-label={`Note for section to ${cp.name}`} />
                          )}
                          {notOpen && cp.hikersNow > 0 && (
                            <p className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-relaxed text-[#8e5a2b]"><Icon name="warning" className="mt-0.5 size-3.5 shrink-0" />{cp.hikersNow} hiker{cp.hikersNow > 1 ? 's are' : ' is'} in this section. Notify them from Active Hikers.</p>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                )}
              </section>
            </div>

            
            <aside className="space-y-5">
              <section className="rounded-xl border border-[#e6eee8] bg-white p-4 sm:p-5" aria-label="Trail settings">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="truncate text-[14px] font-semibold text-[#2b4034]">{trail.name}</h2>
                    <p className="mt-1 text-[11px] text-[#96a39a]">{trail.difficulty} · {round1(stats.distance)} km · {checkpoints.length} checkpoints</p>
                  </div>
                  <StatusBadge status={trail.status} />
                </div>

                <div className="mt-5">
                  <p className={`mb-2 ${sectionTitle}`}>Whole trail status</p>
                  <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#f3f7f4] p-1">
                    {STATUSES.map((s) => (
                      <button key={s} type="button" onClick={() => updateTrail({ status: s })}
                        className={`rounded-md py-2 text-[12px] font-medium transition-colors ${trail.status === s ? 'bg-white text-[#059669] shadow-sm' : 'text-[#718078] hover:text-[#31483b]'}`}>{s}</button>
                    ))}
                  </div>
                  {trail.status !== 'Open' && (
                    <label className="mt-3 block">
                      <span className={labelClass}>Reason <span className="font-normal text-[#a2b1a7]">(shown to staff)</span></span>
                      <textarea rows={3} value={trail.statusNote} onChange={(e) => updateTrail({ statusNote: e.target.value })} placeholder="Why is the trail restricted or closed?" className={`${inputClass} h-auto py-2.5`} />
                    </label>
                  )}
                  {trail.status !== 'Open' && stats.hikers > 0 && (
                    <p className="mt-3 flex gap-2 rounded-lg border border-[#f4dfcc] bg-[#FFFAF5] p-3 text-[12px] leading-relaxed text-[#8e5a2b]">
                      <Icon name="warning" className="mt-0.5 size-4 shrink-0" />
                      {stats.hikers} hikers are still on the trail. Notify them from Active Hikers using Ping Hiker / Send Alert.
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  <p className={`mb-2 ${sectionTitle}`}>Capacity</p>
                  <CapacityBar current={stats.hikers} max={trail.maxHikers} />
                  <label className="mt-3 flex items-center justify-between gap-3 text-[12px] text-[#5b6b62]">
                    <span className="whitespace-nowrap">Max hikers allowed</span>
                    <input type="number" min={0} value={trail.maxHikers} onChange={(e) => updateTrail({ maxHikers: Math.max(0, Number(e.target.value)) })} className={`${inputClass} w-28`} />
                  </label>
                </div>

                <div className="mt-6">
                  <p className={`mb-2 ${sectionTitle}`}>Rules</p>
                  <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#e2e9e5] px-3 py-2.5 text-[12.5px] text-[#31443a]">
                    <span>
                      Accredited guide required
                      <span className="mt-0.5 block text-[10.5px] text-[#98a59c]">Hikers must be with a guide on this trail</span>
                    </span>
                    <input type="checkbox" checked={trail.guideRequired} onChange={(e) => updateTrail({ guideRequired: e.target.checked })} className="size-4 shrink-0 accent-[#059669]" />
                  </label>
                  <label className="mt-3 flex items-center justify-between gap-3 text-[12px] text-[#5b6b62]">
                    <span className="whitespace-nowrap">Estimated time (hours)</span>
                    <input type="number" min={0} step={0.5} value={trail.estHours} onChange={(e) => updateTrail({ estHours: Math.max(0, Number(e.target.value)) })} className={`${inputClass} w-28`} />
                  </label>
                </div>

                {trail.description && (
                  <div className="mt-6">
                    <p className={`mb-1.5 ${sectionTitle}`}>About</p>
                    <p className="rounded-lg bg-[#f8fbf9] p-3 text-[12.5px] leading-relaxed text-[#4f6158]">{trail.description}</p>
                  </div>
                )}
              </section>
            </aside>
          </div>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6eee8] pt-4 text-[9px] text-[#99a79e]">
            <span>© 2025 LANDAS Admin</span>
            <span>{stats.sections} sections · {checkpoints.length} checkpoints</span>
          </footer>
        </main>
      </div>

      
      {formOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <button type="button" className="absolute inset-0 bg-slate-950/25" aria-label="Close form" onClick={() => setFormOpen(false)} />
          <form onSubmit={submitCheckpoint} className="relative max-h-full w-full max-w-[460px] overflow-y-auto rounded-xl bg-white shadow-xl" role="dialog" aria-modal="true" aria-label="Add checkpoint">
            <div className="flex items-center justify-between border-b border-[#eef3ef] p-5">
              <h2 className="text-[16px] font-bold text-[#263b30]">Add checkpoint</h2>
              <button type="button" onClick={() => setFormOpen(false)} className="grid size-8 place-items-center rounded-lg text-[#8b988f] hover:bg-[#f4f8f5]" aria-label="Close"><Icon name="x" className="size-4" /></button>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className={labelClass}>Checkpoint name</span>
                <input required autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rest Stop 2" className={inputClass} />
              </label>
              <label>
                <span className={labelClass}>Distance from trailhead (km)</span>
                <input type="number" min={0} step={0.1} required value={form.km} onChange={(e) => setForm({ ...form, km: Math.max(0, Number(e.target.value)) })} className={inputClass} />
              </label>
              <label>
                <span className={labelClass}>Elevation (m)</span>
                <input type="number" min={0} required value={form.elevation} onChange={(e) => setForm({ ...form, elevation: Math.max(0, Number(e.target.value)) })} className={inputClass} />
              </label>
              <p className="rounded-lg bg-[#F4F9F6] px-3 py-2 text-[11px] leading-relaxed text-[#829187] sm:col-span-2">The checkpoint is placed in order by distance, and the stretch of trail leading to it becomes a new section.</p>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#eef3ef] p-4">
              <button type="button" onClick={() => setFormOpen(false)} className="h-10 rounded-lg border border-[#e2e9e5] px-4 text-[13px] font-semibold text-[#5b6b62] hover:bg-[#f4f8f5]">Cancel</button>
              <button type="submit" className="h-10 rounded-lg bg-[#059669] px-4 text-[13px] font-semibold text-white hover:bg-[#047857]">Add checkpoint</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}