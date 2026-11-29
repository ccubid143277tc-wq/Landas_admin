import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import Sidebar from './Sidebar.tsx'



type IconName = 'menu' | 'bell' | 'search' | 'plus' | 'alert' | 'clock' | 'check' | 'pin' | 'user' | 'users' | 'x' | 'flag'

const iconPaths: Record<IconName, string[]> = {
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  bell: ['M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9', 'M10 21h4'],
  search: ['M11 19a8 8 0 100-16 8 8 0 000 16z', 'M21 21l-4.3-4.3'],
  plus: ['M12 5v14', 'M5 12h14'],
  alert: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'M12 8v4', 'M12 16h.01'],
  clock: ['M12 22a10 10 0 110-20 10 10 0 010 20z', 'M12 6v6l4 2'],
  check: ['M20 6L9 17l-5-5'],
  pin: ['M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z', 'M12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z'],
  user: ['M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M12 11a4 4 0 100-8 4 4 0 000 8z'],
  users: ['M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M10 11a4 4 0 100-8 4 4 0 000 8z', 'M20 21v-2a4 4 0 00-3-3.87', 'M16 3.13a4 4 0 010 7.75'],
  x: ['M18 6L6 18', 'M6 6l12 12'],
  flag: ['M4 22V4', 'M4 4h12l-2 4 2 4H4'],
}

function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name].map((path) => <path key={path} d={path} />)}</svg>
}



const TIME_ZONE = 'Asia/Manila'
const dateFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'short', day: 'numeric', year: 'numeric' })
const timeFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit', hour12: true })
const reportFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })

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



type Severity = 'Low' | 'Medium' | 'High' | 'Critical'
type Status = 'Open' | 'In Progress' | 'Resolved'
type IncidentType = 'Injury' | 'Lost Hiker' | 'Trail Hazard' | 'Weather' | 'Wildlife' | 'Other'

type Incident = {
  id: string
  title: string
  type: IncidentType
  location: string
  reportedBy: string
  reportedAt: string 
  severity: Severity
  status: Status
  hikersInvolved: number
  description: string
}

const SEVERITIES: Severity[] = ['Low', 'Medium', 'High', 'Critical']
const STATUSES: Status[] = ['Open', 'In Progress', 'Resolved']
const TYPES: IncidentType[] = ['Injury', 'Lost Hiker', 'Trail Hazard', 'Weather', 'Wildlife', 'Other']


const sampleIncidents: Incident[] = [
  { id: 'INC-1042', title: 'Twisted ankle on descent', type: 'Injury', location: 'Ridge Junction', reportedBy: 'Ranger Post 2', reportedAt: '2026-11-29T15:40:00+08:00', severity: 'High', status: 'Open', hikersInvolved: 1, description: 'Hiker slipped on wet rocks while descending. Conscious and responsive but unable to walk unassisted. Companion is with the hiker.' },
  { id: 'INC-1041', title: 'Fallen tree blocking trail', type: 'Trail Hazard', location: 'Summit Trail · Km 3', reportedBy: 'Guide R. Santos', reportedAt: '2026-11-29T13:15:00+08:00', severity: 'Medium', status: 'Open', hikersInvolved: 0, description: 'Large tree fell across the trail after strong winds. Hikers are detouring through a steep side path.' },
  { id: 'INC-1040', title: 'Group separated from guide', type: 'Lost Hiker', location: 'Mossy Forest Section', reportedBy: 'Guide L. Abella', reportedAt: '2026-11-29T11:05:00+08:00', severity: 'Critical', status: 'In Progress', hikersInvolved: 3, description: 'Three hikers fell behind and lost sight of the group in fog. Last radio contact 10 minutes after separation. Rescue team dispatched.' },
  { id: 'INC-1039', title: 'Slippery descent from heavy rain', type: 'Weather', location: 'Campsite 2 to Trailhead', reportedBy: 'Ranger Post 1', reportedAt: '2026-11-28T16:30:00+08:00', severity: 'Low', status: 'Resolved', hikersInvolved: 0, description: 'Heavy afternoon rain made the lower trail muddy. Advisory posted and hikers briefed at the trailhead.' },
  { id: 'INC-1038', title: 'Wild boar sighting near camp', type: 'Wildlife', location: 'Campsite 2', reportedBy: 'Hiker report', reportedAt: '2026-11-28T09:20:00+08:00', severity: 'Medium', status: 'Resolved', hikersInvolved: 0, description: 'Wild boar seen foraging near tents. Campers advised to secure food. Animal left the area.' },
  { id: 'INC-1037', title: 'Dehydration at summit', type: 'Injury', location: 'Summit', reportedBy: 'Ranger Post 3', reportedAt: '2026-11-27T12:45:00+08:00', severity: 'Medium', status: 'Resolved', hikersInvolved: 1, description: 'Hiker showed signs of dehydration. Given fluids and rest, then escorted down safely.' },
]



const severityStyles: Record<Severity, string> = {
  Low: 'bg-[#f1f4f2] text-[#5f6f66]',
  Medium: 'bg-[#FEF3C7] text-[#A16207]',
  High: 'bg-[#FFF0E1] text-[#B9652D]',
  Critical: 'bg-[#FCE9E6] text-[#B94E45]',
}

const statusStyles: Record<Status, { pill: string; dot: string }> = {
  Open: { pill: 'bg-[#FFF8F7] text-[#B94E45] border-[#f2dfdc]', dot: 'bg-[#E0675A]' },
  'In Progress': { pill: 'bg-[#FFFBF2] text-[#A16207] border-[#f2e5c7]', dot: 'bg-[#E0A63A]' },
  Resolved: { pill: 'bg-[#ECFDF5] text-[#047857] border-[#d6f1e0]', dot: 'bg-[#10B981]' },
}

function SeverityBadge({ severity }: { severity: Severity }) {
  return <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${severityStyles[severity]}`}>{severity}</span>
}

function StatusBadge({ status }: { status: Status }) {
  const style = statusStyles[status]
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.pill}`}>
      <i className={`size-1.5 rounded-full ${style.dot}`} />{status}
    </span>
  )
}



const emptyForm = { title: '', type: 'Injury' as IncidentType, location: '', severity: 'Medium' as Severity, hikersInvolved: 0, description: '' }

const navRoutes: Record<string, string> = {
  'Command Monitor': '/dashboard',
  'Active Hikers': '/active-hikers',
  'Trails & Routes': '/trails',
  Settings: '/settings',
}

export default function IncidentReports() {
  const [collapsed, setCollapsed] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [incidents, setIncidents] = useState<Incident[]>(sampleIncidents)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | Status>('All')
  const [severityFilter, setSeverityFilter] = useState<'All' | Severity>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)

  
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setSelectedId(null); setFormOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleNavigation = (label: string) => {
    if (label === 'Incident Reports') { setSidebarOpen(false); return }
    const path = navRoutes[label]
    if (path) window.location.assign(path)
  }

  const counts = useMemo(() => ({
    open: incidents.filter((i) => i.status === 'Open').length,
    inProgress: incidents.filter((i) => i.status === 'In Progress').length,
    resolved: incidents.filter((i) => i.status === 'Resolved').length,
    critical: incidents.filter((i) => i.severity === 'Critical' && i.status !== 'Resolved').length,
  }), [incidents])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return incidents.filter((i) => {
      if (statusFilter !== 'All' && i.status !== statusFilter) return false
      if (severityFilter !== 'All' && i.severity !== severityFilter) return false
      if (!q) return true
      return [i.id, i.title, i.location, i.type, i.reportedBy].some((field) => field.toLowerCase().includes(q))
    })
  }, [incidents, query, statusFilter, severityFilter])

  const selected = incidents.find((i) => i.id === selectedId) ?? null

  const updateStatus = (id: string, status: Status) => {
    
    setIncidents((list) => list.map((i) => (i.id === id ? { ...i, status } : i)))
  }

  const submitReport = (event: FormEvent) => {
    event.preventDefault()
    const nextNumber = Math.max(1000, ...incidents.map((i) => Number(i.id.split('-')[1]) || 0)) + 1
    const newIncident: Incident = {
      ...form,
      id: `INC-${nextNumber}`,
      title: form.title.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
      reportedBy: 'Administrator',
      reportedAt: new Date().toISOString(),
      status: 'Open',
    }
    
    setIncidents((list) => [newIncident, ...list])
    setForm(emptyForm)
    setFormOpen(false)
  }

  const summary = [
    { label: 'Open', value: counts.open, note: 'Waiting for ranger review', icon: 'flag' as const, card: 'border-[#f2dfdc] bg-[#FFF8F7]', iconBox: 'bg-[#FCE9E6] text-[#C15B50]', filter: 'Open' as const },
    { label: 'In Progress', value: counts.inProgress, note: 'Response team assigned', icon: 'clock' as const, card: 'border-[#f2e5c7] bg-[#FFFBF2]', iconBox: 'bg-[#FFF2D8] text-[#B7791F]', filter: 'In Progress' as const },
    { label: 'Resolved', value: counts.resolved, note: 'Closed incidents', icon: 'check' as const, card: 'border-[#d7efdf] bg-[#ECFDF5]', iconBox: 'bg-white/80 text-[#059669]', filter: 'Resolved' as const },
    { label: 'Critical Active', value: counts.critical, note: 'Needs immediate action', icon: 'alert' as const, card: 'border-[#f4dfcc] bg-[#FFFAF5]', iconBox: 'bg-[#FFF0E1] text-[#C87832]', filter: 'All' as const },
  ]

  const inputClass = 'h-10 w-full rounded-lg border border-[#e2e9e5] bg-white px-3 text-[13px] text-[#263b30] outline-none transition-colors placeholder:text-[#a5b1aa] focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/15'

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#19332a] md:flex">
      <Sidebar
        variant="monitoring"
        activeNav="Incident Reports"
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
              <h1 className="truncate text-[17px] font-bold tracking-[-0.02em] text-[#263b30] sm:text-[19px]">Incident Reports</h1>
              <p className="mt-1 hidden text-[10px] text-[#91a097] sm:block">Ranger review queue · Mt. Megatong regional operations</p>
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
          
          <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4" aria-label="Incident summary">
            {summary.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => { setStatusFilter(item.filter); if (item.label === 'Critical Active') setSeverityFilter('Critical') }}
                className={`min-h-[104px] rounded-xl border p-3.5 text-left transition-shadow hover:shadow-sm sm:p-4 ${item.card}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[11px] font-medium text-[#718078]">{item.label}</p>
                  <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${item.iconBox}`}><Icon name={item.icon} className="size-4" /></span>
                </div>
                <p className="mt-1 text-[22px] font-bold leading-none tracking-[-0.04em] text-[#20372b]">{item.value}</p>
                <p className="mt-2 text-[10px] text-[#98a59c]">{item.note}</p>
              </button>
            ))}
          </section>

          
          <section className="rounded-xl border border-[#e6eee8] bg-white" aria-label="Incident list">
            
            <div className="flex flex-col gap-3 border-b border-[#eef3ef] p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-1 rounded-lg bg-[#f3f7f4] p-1">
                {(['All', ...STATUSES] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatusFilter(s)}
                    className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors ${statusFilter === s ? 'bg-white text-[#059669] shadow-sm' : 'text-[#718078] hover:text-[#31483b]'}`}
                  >{s}</button>
                ))}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="relative block sm:w-64">
                  <span className="sr-only">Search reports</span>
                  <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#a5b1aa]" />
                  <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search ID, title, location…" className={`${inputClass} pl-9`} />
                </label>
                <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value as 'All' | Severity)} className={`${inputClass} sm:w-40`} aria-label="Filter by severity">
                  <option value="All">All severities</option>
                  {SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button type="button" onClick={() => setFormOpen(true)} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#047857]">
                  <Icon name="plus" className="size-4" />New report
                </button>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="px-4 py-14 text-center">
                <p className="text-[14px] font-semibold text-[#31443a]">No reports found</p>
                <p className="mt-1 text-[12px] text-[#98a59c]">Try a different search or clear the filters.</p>
                <button type="button" onClick={() => { setQuery(''); setStatusFilter('All'); setSeverityFilter('All') }} className="mt-4 text-[12px] font-semibold text-[#059669] hover:underline">Clear filters</button>
              </div>
            ) : (
              <>
                
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-left text-[12px]">
                    <thead>
                      <tr className="border-b border-[#eef3ef] text-[10px] font-bold uppercase tracking-[0.08em] text-[#a2b1a7]">
                        <th className="px-4 py-3 font-bold">Report</th>
                        <th className="px-4 py-3 font-bold">Location</th>
                        <th className="px-4 py-3 font-bold">Reported</th>
                        <th className="px-4 py-3 font-bold">Severity</th>
                        <th className="px-4 py-3 font-bold">Status</th>
                        <th className="px-4 py-3" />
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((i) => (
                        <tr key={i.id} onClick={() => setSelectedId(i.id)} className="cursor-pointer border-b border-[#f1f5f2] transition-colors last:border-0 hover:bg-[#f8fbf9]">
                          <td className="px-4 py-3.5">
                            <p className="font-semibold text-[#263b30]">{i.title}</p>
                            <p className="mt-0.5 text-[10.5px] text-[#98a59c]">{i.id} · {i.type}</p>
                          </td>
                          <td className="px-4 py-3.5 text-[#5b6b62]">{i.location}</td>
                          <td className="px-4 py-3.5 text-[#5b6b62]">
                            <p>{reportFormat.format(new Date(i.reportedAt))}</p>
                            <p className="mt-0.5 text-[10.5px] text-[#98a59c]">{i.reportedBy}</p>
                          </td>
                          <td className="px-4 py-3.5"><SeverityBadge severity={i.severity} /></td>
                          <td className="px-4 py-3.5"><StatusBadge status={i.status} /></td>
                          <td className="px-4 py-3.5 text-right"><span className="text-[12px] font-semibold text-[#059669]">View</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                
                <ul className="divide-y divide-[#f1f5f2] md:hidden">
                  {filtered.map((i) => (
                    <li key={i.id}>
                      <button type="button" onClick={() => setSelectedId(i.id)} className="w-full px-4 py-3.5 text-left hover:bg-[#f8fbf9]">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-semibold text-[#263b30]">{i.title}</p>
                            <p className="mt-0.5 text-[11px] text-[#98a59c]">{i.id} · {i.location}</p>
                          </div>
                          <StatusBadge status={i.status} />
                        </div>
                        <div className="mt-2 flex items-center gap-2 text-[11px] text-[#98a59c]">
                          <SeverityBadge severity={i.severity} />
                          <span>{reportFormat.format(new Date(i.reportedAt))}</span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6eee8] pt-4 text-[9px] text-[#99a79e]">
            <span>© 2025 LANDAS Admin</span>
            <span>Showing {filtered.length} of {incidents.length} reports</span>
          </footer>
        </main>
      </div>

      
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button type="button" className="absolute inset-0 bg-slate-950/25" aria-label="Close details" onClick={() => setSelectedId(null)} />
          <aside className="relative flex h-full w-full max-w-[420px] flex-col bg-white shadow-xl" role="dialog" aria-modal="true" aria-label={`Incident ${selected.id}`}>
            <div className="flex items-start justify-between gap-3 border-b border-[#eef3ef] p-5">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#98a59c]">{selected.id} · {selected.type}</p>
                <h2 className="mt-1 text-[17px] font-bold tracking-[-0.02em] text-[#263b30]">{selected.title}</h2>
                <div className="mt-2 flex flex-wrap gap-2"><SeverityBadge severity={selected.severity} /><StatusBadge status={selected.status} /></div>
              </div>
              <button type="button" onClick={() => setSelectedId(null)} className="grid size-8 shrink-0 place-items-center rounded-lg text-[#8b988f] hover:bg-[#f4f8f5]" aria-label="Close"><Icon name="x" className="size-4" /></button>
            </div>

            <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5">
              <dl className="grid gap-4 text-[12.5px]">
                {[
                  { icon: 'pin' as const, label: 'Location', value: selected.location },
                  { icon: 'clock' as const, label: 'Reported', value: reportFormat.format(new Date(selected.reportedAt)) },
                  { icon: 'user' as const, label: 'Reported by', value: selected.reportedBy },
                  { icon: 'users' as const, label: 'Hikers involved', value: String(selected.hikersInvolved) },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f3f7f4] text-[#6d7d74]"><Icon name={row.icon} className="size-4" /></span>
                    <div>
                      <dt className="text-[10.5px] text-[#98a59c]">{row.label}</dt>
                      <dd className="font-medium text-[#31443a]">{row.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div>
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#a2b1a7]">Description</p>
                <p className="rounded-lg bg-[#f8fbf9] p-3 text-[12.5px] leading-relaxed text-[#4f6158]">{selected.description || 'No description provided.'}</p>
              </div>
            </div>

            <div className="flex gap-2 border-t border-[#eef3ef] p-4">
              {selected.status === 'Open' && (
                <button type="button" onClick={() => updateStatus(selected.id, 'In Progress')} className="h-10 flex-1 rounded-lg border border-[#f2e5c7] bg-[#FFFBF2] text-[13px] font-semibold text-[#A16207] hover:bg-[#FFF2D8]">Start response</button>
              )}
              {selected.status !== 'Resolved' ? (
                <button type="button" onClick={() => updateStatus(selected.id, 'Resolved')} className="h-10 flex-1 rounded-lg bg-[#059669] text-[13px] font-semibold text-white hover:bg-[#047857]">Mark resolved</button>
              ) : (
                <button type="button" onClick={() => updateStatus(selected.id, 'Open')} className="h-10 flex-1 rounded-lg border border-[#e2e9e5] text-[13px] font-semibold text-[#5b6b62] hover:bg-[#f4f8f5]">Reopen report</button>
              )}
            </div>
          </aside>
        </div>
      )}

      
      {formOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <button type="button" className="absolute inset-0 bg-slate-950/25" aria-label="Close form" onClick={() => setFormOpen(false)} />
          <form onSubmit={submitReport} className="relative max-h-full w-full max-w-[520px] overflow-y-auto rounded-xl bg-white shadow-xl" role="dialog" aria-modal="true" aria-label="New incident report">
            <div className="flex items-center justify-between border-b border-[#eef3ef] p-5">
              <h2 className="text-[16px] font-bold text-[#263b30]">New incident report</h2>
              <button type="button" onClick={() => setFormOpen(false)} className="grid size-8 place-items-center rounded-lg text-[#8b988f] hover:bg-[#f4f8f5]" aria-label="Close"><Icon name="x" className="size-4" /></button>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Title</span>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Twisted ankle on descent" className={inputClass} />
              </label>
              <label>
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Type</span>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as IncidentType })} className={inputClass}>
                  {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>
              <label>
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Severity</span>
                <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value as Severity })} className={inputClass}>
                  {SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label>
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Location</span>
                <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Ridge Junction" className={inputClass} />
              </label>
              <label>
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Hikers involved</span>
                <input type="number" min={0} value={form.hikersInvolved} onChange={(e) => setForm({ ...form, hikersInvolved: Math.max(0, Number(e.target.value)) })} className={inputClass} />
              </label>
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Description</span>
                <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What happened, current condition, actions taken…" className={`${inputClass} h-auto py-2.5`} />
              </label>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#eef3ef] p-4">
              <button type="button" onClick={() => setFormOpen(false)} className="h-10 rounded-lg border border-[#e2e9e5] px-4 text-[13px] font-semibold text-[#5b6b62] hover:bg-[#f4f8f5]">Cancel</button>
              <button type="submit" className="h-10 rounded-lg bg-[#059669] px-4 text-[13px] font-semibold text-white hover:bg-[#047857]">Submit report</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}