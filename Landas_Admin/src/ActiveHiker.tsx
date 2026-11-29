import { useEffect, useMemo, useState, type FormEvent } from 'react'
import Sidebar from './Sidebar.tsx'

/* ---------- Live clock (Philippine time) ---------- */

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

type HikerStatus = 'On Trail' | 'At Camp' | 'Overdue'
type StatusFilter = 'All' | HikerStatus

type Hiker = {
  id: string
  name: string
  initials: string
  permit: string
  checkpoint: string
  checkIn: string
  eta: string
  guide: string
  groupSize: number
  status: HikerStatus
  mapX: number
  mapY: number
  phone: string
  lastPing: string
  avatar: string
}

type IconName = 'grid' | 'users' | 'alert' | 'mountain' | 'settings' | 'help' | 'plus' | 'search' | 'menu' | 'chevron' | 'pin' | 'clock' | 'phone' | 'send' | 'close' | 'check'

const paths: Record<IconName, string[]> = {
  grid: ['M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7z'],
  users: ['M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M10 11a4 4 0 100-8 4 4 0 000 8z', 'M20 21v-2a4 4 0 00-3-3.87', 'M16 3.13a4 4 0 010 7.75'],
  alert: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'M12 8v4', 'M12 16h.01'],
  mountain: ['M3 19l7-12 4 7 2-3 5 8H3z', 'M14 15l2 2 4-4'],
  settings: ['M12 8a4 4 0 100 8 4 4 0 000-8z', 'M19.4 15a1.7 1.7 0 00.34 1.88l.06.06-1.6 2.77-.08-.02a1.7 1.7 0 00-1.78.61l-.05.07h-3.2l-.04-.08a1.7 1.7 0 00-1.66-.98h-.1l-1.6-2.77.06-.06A1.7 1.7 0 008.1 15l-.09-.03v-3.2l.09-.03a1.7 1.7 0 00.34-1.88l-.06-.06 1.6-2.77.08.02a1.7 1.7 0 001.78-.61l.05-.07h3.2l.04.08a1.7 1.7 0 001.66.98h.1l1.6 2.77-.06.06a1.7 1.7 0 00-.34 1.88l.09.03v3.2z'],
  help: ['M9.1 9a3 3 0 015.8 1c0 2-3 3-3 3', 'M12 17h.01', 'M22 12a10 10 0 11-20 0 10 10 0 0120 0z'],
  plus: ['M12 5v14', 'M5 12h14'],
  search: ['M11 19a8 8 0 110-16 8 8 0 010 16z', 'M21 21l-4.35-4.35'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  chevron: ['M6 9l6 6 6-6'],
  pin: ['M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0z', 'M12 10a2 2 0 100-4 2 2 0 000 4z'],
  clock: ['M12 8v4l3 2', 'M22 12a10 10 0 11-20 0 10 10 0 0120 0z'],
  phone: ['M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.2 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.8a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.34 1.84.58 2.8.7a2 2 0 011.73 2.03z'],
  send: ['M22 2L11 13', 'M22 2l-7 20-4-9-9-4 20-7z'],
  close: ['M18 6L6 18', 'M6 6l12 12'],
  check: ['M20 6L9 17l-5-5'],
}

function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name].map((path) => <path key={path} d={path} />)}</svg>
}

function QrCodePreview() {
  const size = 25
  const finders = [[0, 0], [size - 7, 0], [0, size - 7]]
  const isFinderArea = (x: number, y: number) => finders.some(([left, top]) => x >= left && x < left + 7 && y >= top && y < top + 7)
  const modules = Array.from({ length: size * size }, (_, index) => {
    const x = index % size
    const y = Math.floor(index / size)
    if (isFinderArea(x, y)) return false
    if (x === 6 || y === 6) return (x + y) % 2 === 0
    return ((x * 17 + y * 31 + x * y * 7) % 13) < 6
  })

  return (
    <svg viewBox="-2 -2 29 29" className="size-[148px] rounded-lg bg-white p-2" role="img" aria-label="Illustrative sample QR code; scanning is not enabled">
      {modules.map((filled, index) => filled && <rect key={index} x={index % size} y={Math.floor(index / size)} width="1" height="1" fill="#19332a" />)}
      {finders.map(([left, top]) => <g key={`${left}-${top}`} transform={`translate(${left} ${top})`}>
        <rect width="7" height="7" fill="#19332a" />
        <rect x="1" y="1" width="5" height="5" fill="#fff" />
        <rect x="2" y="2" width="3" height="3" fill="#19332a" />
      </g>)}
      <rect x="10" y="10" width="5" height="5" rx="1" fill="#fff" />
      <path d="M11 12.5h3M12.5 11v3" stroke="#10B981" strokeWidth=".8" />
    </svg>
  )
}

const initialHikers: Hiker[] = [
  { id: '1', name: 'Ava Martinez', initials: 'AM', permit: '#LND-0842', checkpoint: 'Camp 2', checkIn: '7:42 AM', eta: '12:30 PM', guide: 'J. Rivera', groupSize: 4, status: 'On Trail', mapX: 58, mapY: 41, phone: '+63 917 555 0142', lastPing: 'Just now', avatar: 'bg-[#e6f4ea] text-[#34784c]' },
  { id: '2', name: 'James Lee', initials: 'JL', permit: '#LND-0837', checkpoint: 'Ridge Viewpoint', checkIn: '6:58 AM', eta: '1:15 PM', guide: 'M. Santos', groupSize: 3, status: 'On Trail', mapX: 43, mapY: 61, phone: '+63 917 555 0187', lastPing: '1 min ago', avatar: 'bg-[#e8efff] text-[#526caa]' },
  { id: '3', name: 'Sofia Chen', initials: 'SC', permit: '#LND-0829', checkpoint: 'Base Camp', checkIn: '8:10 AM', eta: '11:45 AM', guide: 'A. Dizon', groupSize: 6, status: 'At Camp', mapX: 27, mapY: 75, phone: '+63 917 555 0129', lastPing: '2 min ago', avatar: 'bg-[#fff1e5] text-[#a66a35]' },
  { id: '4', name: 'Ryan Kim', initials: 'RK', permit: '#LND-0818', checkpoint: 'Pine Loop Junction', checkIn: '5:35 AM', eta: '10:50 AM', guide: 'J. Rivera', groupSize: 2, status: 'Overdue', mapX: 71, mapY: 31, phone: '+63 917 555 0118', lastPing: '18 min ago', avatar: 'bg-[#f1eaff] text-[#7755a6]' },
  { id: '5', name: 'Mia Thompson', initials: 'MT', permit: '#LND-0812', checkpoint: 'Camp 2', checkIn: '7:18 AM', eta: '12:10 PM', guide: 'P. Flores', groupSize: 5, status: 'On Trail', mapX: 51, mapY: 48, phone: '+63 917 555 0112', lastPing: '3 min ago', avatar: 'bg-[#fce9ef] text-[#a34c67]' },
  { id: '6', name: 'Noah Garcia', initials: 'NG', permit: '#LND-0804', checkpoint: 'Waterfall Camp', checkIn: '6:20 AM', eta: '11:30 AM', guide: 'M. Santos', groupSize: 4, status: 'At Camp', mapX: 35, mapY: 68, phone: '+63 917 555 0104', lastPing: '4 min ago', avatar: 'bg-[#e4f3f5] text-[#347984]' },
  { id: '7', name: 'Ella Wilson', initials: 'EW', permit: '#LND-0798', checkpoint: 'Summit Approach', checkIn: '5:12 AM', eta: '9:40 AM', guide: 'A. Dizon', groupSize: 2, status: 'Overdue', mapX: 79, mapY: 22, phone: '+63 917 555 0198', lastPing: '24 min ago', avatar: 'bg-[#f9eee2] text-[#9a6d38]' },
  { id: '8', name: 'Liam Patel', initials: 'LP', permit: '#LND-0786', checkpoint: 'Fern Gully', checkIn: '8:02 AM', eta: '1:40 PM', guide: 'P. Flores', groupSize: 3, status: 'On Trail', mapX: 63, mapY: 53, phone: '+63 917 555 0186', lastPing: '5 min ago', avatar: 'bg-[#e9f2e4] text-[#5c7e42]' },
]

const filterCounts: Record<StatusFilter, number> = { All: 142, 'On Trail': 118, 'At Camp': 19, Overdue: 5 }
const statusStyles: Record<HikerStatus, string> = {
  'On Trail': 'bg-[#ECFDF5] text-[#047857]',
  'At Camp': 'bg-[#E8F8F8] text-[#0F766E]',
  Overdue: 'bg-[#FFF4E5] text-[#B45309]',
}

function StatusBadge({ status }: { status: HikerStatus }) {
  const dot = status === 'On Trail' ? 'bg-[#10B981]' : status === 'At Camp' ? 'bg-[#20A6A0]' : 'bg-[#E59A21]'
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[status]}`}><i className={`size-1.5 rounded-full ${dot}`} />{status}</span>
}

function MiniMap({ selected, hikers, onSelect }: { selected: Hiker; hikers: Hiker[]; onSelect: (hiker: Hiker) => void }) {
  return (
    <div className="relative h-[260px] overflow-hidden rounded-lg border border-[#e4eee6] bg-[#edf5ed]">
      <svg className="absolute inset-0 size-full" viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="640" height="300" fill="#eff6ef" />
        <path d="M0 48C82 17 111 78 188 52S291 14 373 47s144 36 267-9v106c-96 50-172 35-252 67s-131 38-218 2S63 207 0 239Z" fill="#e1efe2" />
        <path d="M0 214c85-54 138-42 202-12s112 41 185 4 157-37 253 12v82H0Z" fill="#e5f1e4" />
        <g fill="none" stroke="#cfdfcf" strokeWidth="1">
          <path d="M-20 42C51 9 98 27 130 54s68 44 120 18 77-59 132-42 74 53 130 45 93-31 152-8" />
          <path d="M-15 61C53 29 92 44 126 71s74 39 119 14 77-56 130-37 76 51 129 44 92-29 153-5" />
          <path d="M-10 82C53 52 93 64 124 90s72 35 116 11 76-53 126-34 74 48 127 40 95-28 155-2" />
          <path d="M-18 161c58-37 104-50 150-28s68 54 122 42 79-46 134-36 93 50 145 38 73-36 123-27" />
          <path d="M-13 182c57-33 100-43 145-23s73 48 126 36 79-43 132-31 90 45 143 33 73-33 123-24" />
          <path d="M-8 203c55-28 96-36 140-17s77 40 128 29 79-39 130-25 91 40 143 28 77-29 126-21" />
        </g>
        <path d="M90 272C160 236 140 203 216 185s43-42 96-57 67-22 96-66 75-16 143-49" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
        <path d="M90 272C160 236 140 203 216 185s43-42 96-57 67-22 96-66 75-16 143-49" fill="none" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
        <path d="M134 294c54-49 57-78 102-92s54-23 74-61 61-31 81-66" fill="none" stroke="#6FC99A" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 6" />
        <g fill="#73977d" opacity=".8"><path d="m160 72 8-15 8 15h-5l-3-6-3 6z" /><path d="m188 89 7-13 7 13h-4l-3-5-3 5z" /><path d="m484 196 8-15 8 15h-5l-3-6-3 6z" /><path d="m517 218 7-13 7 13h-4l-3-5-3 5z" /></g>
      </svg>
      <div className="absolute left-3 top-3 rounded-md border border-white/80 bg-white/90 px-2.5 py-1.5 text-[9px] font-semibold text-[#557362] shadow-sm">Mt. Megatong · Trail 01</div>
      {hikers.map((hiker) => {
        const isSelected = hiker.id === selected.id
        return <button key={hiker.id} type="button" title={`Locate ${hiker.name}`} onClick={() => onSelect(hiker)} className={`absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white text-[8px] font-bold text-white shadow-md transition-transform hover:scale-110 ${isSelected ? 'z-10 size-9 bg-[#059669] ring-4 ring-[#10b981]/25 motion-safe:animate-pulse' : 'size-6 bg-[#41b883]'} ${hiker.status === 'Overdue' && !isSelected ? '!bg-[#e9a43a]' : ''}`} style={{ left: `${hiker.mapX}%`, top: `${hiker.mapY}%` }} aria-label={`Select ${hiker.name} on map`}>{hiker.initials[0]}</button>
      })}
      <div className="absolute bottom-3 left-3 flex items-center gap-3 rounded-md border border-white/80 bg-white/90 px-2.5 py-1.5 text-[8px] text-[#708277] shadow-sm"><span className="flex items-center gap-1"><i className="size-2 rounded-full bg-[#10B981]" />Hikers</span><span className="flex items-center gap-1"><i className="h-[2px] w-3 rounded bg-[#10B981]" />Trail</span><span className="flex items-center gap-1"><i className="size-2 rounded-full bg-[#e9a43a]" />Overdue</span></div>
      <div className="absolute bottom-3 right-3 rounded-lg border border-white/90 bg-white px-3 py-2 shadow-lg"><p className="text-[9px] font-semibold text-[#304a39]">{selected.name}</p><p className="mt-0.5 text-[8px] text-[#829187]">{selected.checkpoint} · {selected.lastPing}</p></div>
    </div>
  )
}

export default function ActiveHiker() {
  const [hikers, setHikers] = useState(initialHikers)
  const [selectedId, setSelectedId] = useState(initialHikers[0].id)
  const [filter, setFilter] = useState<StatusFilter>('All')
  const [query, setQuery] = useState('')
  const [trail, setTrail] = useState('All trails')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [showCheckIn, setShowCheckIn] = useState(false)
  const [pingNotice, setPingNotice] = useState('')
  const selected = hikers.find((hiker) => hiker.id === selectedId) ?? hikers[0]
  const visibleHikers = useMemo(() => hikers.filter((hiker) => {
    const matchesStatus = filter === 'All' || hiker.status === filter
    const matchesTrail = trail === 'All trails' || trail === 'Mt. Megatong'
    const term = query.trim().toLowerCase()
    const matchesSearch = !term || `${hiker.name} ${hiker.permit} ${hiker.checkpoint} ${hiker.guide}`.toLowerCase().includes(term)
    return matchesStatus && matchesTrail && matchesSearch
  }), [filter, hikers, query, trail])

  const logCheckIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const permit = String(formData.get('permit') ?? '').trim()
    if (!name || !permit) return
    const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0].toUpperCase()).join('')
    const newHiker: Hiker = {
      id: `${Date.now()}`, name, initials,
      permit: permit.startsWith('#') ? permit : `#${permit}`,
      checkpoint: 'Trailhead',
      checkIn: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      eta: 'Not set', guide: 'Unassigned', groupSize: 1, status: 'On Trail',
      mapX: 31, mapY: 59, phone: 'Not provided', lastPing: 'Just checked in',
      avatar: 'bg-[#e6f4ea] text-[#34784c]',
    }
    setHikers((current) => [newHiker, ...current])
    setSelectedId(newHiker.id)
    setFilter('All')
    setQuery('')
    setShowCheckIn(false)
  }

  const selectHiker = (hiker: Hiker) => {
    setSelectedId(hiker.id)
    setPingNotice('')
  }

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#19332a] md:flex">
      <Sidebar
        activeNav="Active hikers"
        collapsed={collapsed}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSelect={(label) => {
          if (label === 'Overview') {
            window.location.assign('/dashboard')
          } else if (label === 'Settings') {
            window.location.assign('/settings')
          } else if (label === 'Profile') {
            window.location.assign('/profile')
          } else {
            setSidebarOpen(false)
          }
        }}
      />

      <div className="min-h-screen min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#e9efeb] bg-white/95 px-4 backdrop-blur md:px-7">
          <div className="flex min-w-0 items-center gap-3"><button type="button" className="grid size-9 shrink-0 place-items-center rounded-lg text-[#66776d] hover:bg-[#f4f8f5] hover:text-[#059669]" aria-label="Toggle navigation" onClick={() => {
            if (window.matchMedia('(min-width: 768px)').matches) setCollapsed((value) => !value)
            else setSidebarOpen(true)
          }}><Icon name="menu" className="size-5" /></button><div className="min-w-0"><h1 className="truncate text-[16px] font-bold text-[#263b30]">Active Hikers</h1><p className="mt-0.5 hidden text-[11px] text-[#91a097] sm:block">Real-time trail check-ins and hiker safety monitoring</p></div></div>
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <div className="hidden items-center gap-3 sm:flex">
              <LiveClock />
              <span className="h-5 w-px bg-[#dfe6e2]" aria-hidden="true" />
              <span className="text-[12px] font-bold text-[#263b30]">Admin</span>
            </div>
            <button type="button" onClick={() => setShowCheckIn(true)} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#059669] px-3 text-[10px] font-semibold text-white shadow-sm transition-colors hover:bg-[#047857] sm:px-4 sm:text-[11px]"><Icon name="plus" /><span className="hidden sm:inline">Log Manual Check-In</span><span className="sm:hidden">Log Check-In</span></button>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] px-4 py-5 md:px-7 md:py-7">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2"><div><p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#8a9a90]">Workspace / Hiker safety</p><h2 className="mt-1 text-[20px] font-bold tracking-[-0.03em] text-[#1d3328]">Trail directory</h2></div><span className="inline-flex items-center gap-1.5 rounded-full border border-[#dcefe1] bg-white px-2.5 py-1.5 text-[9px] font-medium text-[#718078]"><i className="size-1.5 rounded-full bg-[#10B981]" />Demo roster · synced just now</span></div>

          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
            <div className="min-w-0 space-y-4">
              <section className="grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Hiker status summary">
                <article className="rounded-xl border border-[#e8efea] bg-white p-4"><div className="flex items-center justify-between"><span className="text-[11px] font-medium text-[#718078]">On Trail</span><span className="grid size-8 place-items-center rounded-lg bg-[#ECFDF5] text-[#059669]"><Icon name="mountain" /></span></div><div className="mt-2 flex items-end justify-between"><p className="text-[25px] font-bold leading-none tracking-[-0.04em] text-[#20372b]">118</p><span className="mb-0.5 flex items-center gap-1 text-[9px] text-[#13844f]"><i className="size-1.5 rounded-full bg-[#10B981]" />Live</span></div></article>
                <article className="rounded-xl border border-[#e8efea] bg-white p-4"><div className="flex items-center justify-between"><span className="text-[11px] font-medium text-[#718078]">At Camp / Waypoint</span><span className="grid size-8 place-items-center rounded-lg bg-[#E8F8F8] text-[#0F766E]"><Icon name="pin" /></span></div><div className="mt-2 flex items-end justify-between"><p className="text-[25px] font-bold leading-none tracking-[-0.04em] text-[#20372b]">19</p><span className="mb-0.5 text-[9px] text-[#8b9b91]">Checked in</span></div></article>
                <article className="rounded-xl border border-[#f4e3c9] bg-[#FFF9F0] p-4"><div className="flex items-center justify-between"><span className="text-[11px] font-medium text-[#8e6e45]">Overdue Check-Out</span><span className="grid size-8 place-items-center rounded-lg bg-[#FEF0DA] text-[#BB7817]"><Icon name="alert" /></span></div><div className="mt-2 flex items-end justify-between"><p className="text-[25px] font-bold leading-none tracking-[-0.04em] text-[#8a5412]">5</p><span className="mb-0.5 text-[9px] font-medium text-[#b7791f]">Needs attention</span></div></article>
              </section>

              <section className="overflow-hidden rounded-xl border border-[#e8efea] bg-white" aria-label="Active hikers directory">
                <div className="border-b border-[#edf1ee] p-4 sm:p-5">
                  <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between"><div><h2 className="text-[13px] font-semibold text-[#2b4034]">Hiker directory</h2><p className="mt-1 text-[10px] text-[#96a39a]">Monitor active permits and check-in status</p></div><label className="flex h-9 w-full items-center gap-2 rounded-lg border border-[#e8efea] bg-[#fbfdfb] px-3 text-[#9aa69e] xl:max-w-[230px]"><Icon name="search" className="size-4 shrink-0" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full border-0 bg-transparent text-[11px] text-[#34463b] outline-none placeholder:text-[#aab5ad]" placeholder="Search name or permit..." aria-label="Search hikers" /></label></div>
                  <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex gap-1 overflow-x-auto pb-1" role="tablist" aria-label="Filter by hiker status">
                      {(['All', 'On Trail', 'At Camp', 'Overdue'] as StatusFilter[]).map((status) => <button key={status} type="button" role="tab" aria-selected={filter === status} onClick={() => setFilter(status)} className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-[10px] font-medium transition-colors ${filter === status ? 'bg-[#ECFDF5] text-[#047857]' : 'text-[#7f8e84] hover:bg-[#f5f8f6]'}`}>{status}<span className={`rounded-full px-1.5 py-0.5 text-[9px] ${filter === status ? 'bg-white/80 text-[#059669]' : 'bg-[#f2f5f3] text-[#87958c]'}`}>{filterCounts[status]}</span></button>)}
                    </div>
                    <label className="flex h-8 items-center gap-1.5 self-start rounded-lg border border-[#e8efea] bg-white px-2.5 text-[10px] text-[#718078] lg:self-auto"><Icon name="mountain" className="size-3.5" /><select value={trail} onChange={(event) => setTrail(event.target.value)} className="max-w-[130px] cursor-pointer border-0 bg-transparent text-[10px] font-medium outline-none" aria-label="Filter by trail"><option>All trails</option><option>Mt. Megatong</option></select><Icon name="chevron" className="size-3" /></label>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[980px] text-left">
                    <thead className="bg-[#fbfdfb] text-[9px] font-semibold uppercase tracking-[0.08em] text-[#94a198]"><tr><th className="px-4 py-3 font-semibold">Hiker</th><th className="px-3 py-3 font-semibold">Trail · Checkpoint</th><th className="px-3 py-3 font-semibold">Check-in · ETA</th><th className="px-3 py-3 font-semibold">Guide · Group</th><th className="px-3 py-3 font-semibold">Status</th><th className="px-4 py-3 text-right font-semibold">Locate</th></tr></thead>
                    <tbody className="divide-y divide-[#f0f3f1]">
                      {visibleHikers.map((hiker) => <tr key={hiker.id} className={`transition-colors hover:bg-[#fbfdfb] ${hiker.id === selectedId ? 'bg-[#f7fcf8]' : ''}`}>
                        <td className="px-4 py-3"><button type="button" onClick={() => selectHiker(hiker)} className="flex min-w-[160px] items-center gap-2.5 text-left"><span className={`grid size-8 shrink-0 place-items-center rounded-full text-[9px] font-bold ${hiker.avatar}`}>{hiker.initials}</span><span><span className="block whitespace-nowrap text-[10px] font-semibold text-[#35483c]">{hiker.name}</span><span className="mt-0.5 block text-[9px] text-[#97a39b]">{hiker.permit}</span></span></button></td>
                        <td className="px-3 py-3"><span className="block whitespace-nowrap text-[10px] font-medium text-[#52645a]">Mt. Megatong</span><span className="mt-0.5 block whitespace-nowrap text-[9px] text-[#97a39b]">{hiker.checkpoint}</span></td>
                        <td className="px-3 py-3"><span className="block whitespace-nowrap text-[10px] font-medium text-[#52645a]">{hiker.checkIn}</span><span className="mt-0.5 block whitespace-nowrap text-[9px] text-[#97a39b]">ETA {hiker.eta}</span></td>
                        <td className="px-3 py-3"><span className="block whitespace-nowrap text-[10px] font-medium text-[#52645a]">{hiker.guide}</span><span className="mt-0.5 block whitespace-nowrap text-[9px] text-[#97a39b]">{hiker.groupSize} hikers</span></td>
                        <td className="px-3 py-3"><StatusBadge status={hiker.status} /></td>
                        <td className="px-4 py-3 text-right"><button type="button" onClick={() => selectHiker(hiker)} className="inline-flex h-7 items-center gap-1 rounded-md border border-[#dcefe1] px-2 text-[9px] font-semibold text-[#059669] transition-colors hover:bg-[#ECFDF5]"><Icon name="pin" className="size-3.5" />Locate</button></td>
                      </tr>)}
                      {visibleHikers.length === 0 && <tr><td colSpan={6} className="px-4 py-10 text-center text-[11px] text-[#8a9a90]">No hikers match these filters.</td></tr>}
                    </tbody>
                  </table>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#edf1ee] px-4 py-3 text-[9px] text-[#91a097]"><span>Showing {visibleHikers.length} demo records · 142 active permits</span><span>GPS check-ins refresh when connected</span></div>
              </section>
            </div>

            <aside className="space-y-4">
              <section className="rounded-xl border border-[#e8efea] bg-white p-4" aria-labelledby="map-title">
                <div className="mb-3 flex items-center justify-between gap-2"><div><h2 id="map-title" className="text-[13px] font-semibold text-[#2b4034]">Live GPS map</h2><p className="mt-1 text-[10px] text-[#96a39a]">Selected hiker location</p></div><span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-1 text-[8px] font-semibold text-[#047857]"><i className="size-1.5 animate-pulse rounded-full bg-[#10B981]" />LIVE</span></div>
                <MiniMap selected={selected} hikers={hikers} onSelect={selectHiker} />
                <p className="mt-2 text-[9px] leading-4 text-[#9aa69e]">Illustrative trail view · GPS locations are demo data</p>
              </section>
              <section className="rounded-xl border border-[#e8efea] bg-white p-4" aria-labelledby="safety-title">
                <div className="flex items-center justify-between gap-2"><div><h2 id="safety-title" className="text-[13px] font-semibold text-[#2b4034]">Hiker safety</h2><p className="mt-1 text-[10px] text-[#96a39a]">Selected hiker details</p></div><StatusBadge status={selected.status} /></div>
                <div className="mt-4 flex items-center gap-3 border-b border-[#edf1ee] pb-4"><span className={`grid size-11 place-items-center rounded-full text-[11px] font-bold ${selected.avatar}`}>{selected.initials}</span><div className="min-w-0"><p className="truncate text-[13px] font-semibold text-[#30463a]">{selected.name}</p><p className="mt-1 text-[10px] text-[#92a097]">Permit {selected.permit}</p></div></div>
                <dl className="mt-3 space-y-3">
                  <div className="flex items-start gap-2.5"><Icon name="phone" className="mt-0.5 size-3.5 shrink-0 text-[#8b9b91]" /><div><dt className="text-[9px] text-[#9aa69e]">Emergency contact</dt><dd className="mt-0.5 text-[10px] font-medium text-[#52645a]">{selected.phone}</dd></div></div>
                  <div className="flex items-start gap-2.5"><Icon name="users" className="mt-0.5 size-3.5 shrink-0 text-[#8b9b91]" /><div><dt className="text-[9px] text-[#9aa69e]">Assigned trail guide</dt><dd className="mt-0.5 text-[10px] font-medium text-[#52645a]">{selected.guide} <span className="font-normal text-[#91a097]">· group of {selected.groupSize}</span></dd></div></div>
                  <div className="flex items-start gap-2.5"><Icon name="clock" className="mt-0.5 size-3.5 shrink-0 text-[#8b9b91]" /><div><dt className="text-[9px] text-[#9aa69e]">Last GPS ping</dt><dd className="mt-0.5 text-[10px] font-medium text-[#52645a]">{selected.lastPing}</dd></div></div>
                  <div className="flex items-start gap-2.5"><Icon name="pin" className="mt-0.5 size-3.5 shrink-0 text-[#8b9b91]" /><div><dt className="text-[9px] text-[#9aa69e]">Last checkpoint</dt><dd className="mt-0.5 text-[10px] font-medium text-[#52645a]">Mt. Megatong · {selected.checkpoint}</dd></div></div>
                </dl>
                <button type="button" onClick={() => setPingNotice('Demo only — live GPS messaging is not connected.')} className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#059669] text-[11px] font-semibold text-white transition-colors hover:bg-[#047857]"><Icon name="send" />Ping Hiker / Send Alert</button>
                {pingNotice && <p role="status" className="mt-2 rounded-lg bg-[#FFF9F0] px-3 py-2 text-[9px] leading-4 text-[#8e6e45]">{pingNotice}</p>}
              </section>
            </aside>
          </div>
          <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6eee8] pt-4 text-[10px] text-[#99a79e]"><span>© 2025 LANDAS Admin</span><span>Safety monitoring demo</span></footer>
        </main>
      </div>

      {showCheckIn && <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/35 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowCheckIn(false) }}>
        <section role="dialog" aria-modal="true" aria-labelledby="checkin-title" className="my-auto w-full max-w-[680px] rounded-2xl border border-[#e8efea] bg-white p-5 shadow-2xl sm:p-6">
          <div className="flex items-start justify-between gap-3"><div><h2 id="checkin-title" className="text-[15px] font-bold text-[#263b30]">Log manual check-in</h2><p className="mt-1 text-[10px] text-[#91a097]">Add a hiker to the demo trail roster.</p></div><button type="button" aria-label="Close" onClick={() => setShowCheckIn(false)} className="grid size-8 place-items-center rounded-lg text-[#7b8b81] hover:bg-[#f4f8f5]"><Icon name="close" /></button></div>
          <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_220px]">
            <form className="space-y-3" onSubmit={logCheckIn}>
              <label className="block text-[10px] font-medium text-[#52645a]">Hiker name<input name="name" required autoFocus className="mt-1.5 h-10 w-full rounded-lg border border-[#e3ebe5] px-3 text-[11px] outline-none focus:border-[#10B981]" placeholder="Full name" /></label>
              <label className="block text-[10px] font-medium text-[#52645a]">Permit ID<input name="permit" required className="mt-1.5 h-10 w-full rounded-lg border border-[#e3ebe5] px-3 text-[11px] outline-none focus:border-[#10B981]" placeholder="LND-0850" /></label>
              <p className="rounded-lg bg-[#F4F9F6] px-3 py-2 text-[9px] leading-4 text-[#829187]">This demo form creates a local sample record only. It does not update a server or send GPS data.</p>
              <div className="flex justify-end gap-2 pt-1"><button type="button" onClick={() => setShowCheckIn(false)} className="h-9 rounded-lg border border-[#e3ebe5] px-3 text-[10px] font-medium text-[#66776d] hover:bg-[#f8faf8]">Cancel</button><button type="submit" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#059669] px-3 text-[10px] font-semibold text-white hover:bg-[#047857]"><Icon name="check" className="size-3.5" />Add check-in</button></div>
            </form>
            <aside className="flex flex-col items-center rounded-xl border border-[#e8efea] bg-[#F8FBF8] p-3 text-center">
              <span className="text-[10px] font-semibold text-[#405247]">Example QR check-in</span>
              <QrCodePreview />
              <p className="mt-2 text-[9px] leading-4 text-[#829187]">Sample visual only. Scanning and automatic form filling are not connected yet.</p>
              <span className="mt-2 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[8px] font-semibold text-[#047857]">DEMO PREVIEW</span>
            </aside>
          </div>
        </section>
      </div>}
    </div>
  )
}