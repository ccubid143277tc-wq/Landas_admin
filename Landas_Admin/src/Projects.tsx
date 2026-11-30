import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import Sidebar from './Sidebar.tsx'

/* ---------- Icons ---------- */

type IconName = 'menu' | 'bell' | 'search' | 'plus' | 'folder' | 'play' | 'pause' | 'check' | 'pin' | 'user' | 'calendar' | 'x' | 'warning' | 'coins'

const iconPaths: Record<IconName, string[]> = {
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  bell: ['M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9', 'M10 21h4'],
  search: ['M11 19a8 8 0 100-16 8 8 0 000 16z', 'M21 21l-4.3-4.3'],
  plus: ['M12 5v14', 'M5 12h14'],
  folder: ['M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z'],
  play: ['M12 22a10 10 0 110-20 10 10 0 010 20z', 'M10 8l6 4-6 4z'],
  pause: ['M12 22a10 10 0 110-20 10 10 0 010 20z', 'M10 9v6', 'M14 9v6'],
  check: ['M20 6L9 17l-5-5'],
  pin: ['M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z', 'M12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z'],
  user: ['M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M12 11a4 4 0 100-8 4 4 0 000 8z'],
  calendar: ['M4 5h16v16H4z', 'M16 3v4', 'M8 3v4', 'M4 10h16'],
  x: ['M18 6L6 18', 'M6 6l12 12'],
  warning: ['M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z', 'M12 9v4', 'M12 17h.01'],
  coins: ['M12 22a10 10 0 110-20 10 10 0 010 20z', 'M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5', 'M12 6v2', 'M12 16v2'],
}

function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name].map((path) => <path key={path} d={path} />)}</svg>
}

/* ---------- Live clock (Philippine time) ---------- */

const TIME_ZONE = 'Asia/Manila'
const dateFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'short', day: 'numeric', year: 'numeric' })
const timeFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit', hour12: true })
const shortDate = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'short', day: 'numeric' })
const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 })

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

/* ---------- Data types ---------- */

type Category = 'Trail Maintenance' | 'Infrastructure' | 'Safety Equipment' | 'Training' | 'Conservation'
type Status = 'Planning' | 'In Progress' | 'On Hold' | 'Completed'
type Task = { id: string; label: string; done: boolean }

type Project = {
  id: string
  name: string
  category: Category
  location: string
  lead: string
  status: Status
  startDate: string 
  dueDate: string 
  budget: number 
  affectsTrail: boolean 
  description: string
  tasks: Task[]
}

const CATEGORIES: Category[] = ['Trail Maintenance', 'Infrastructure', 'Safety Equipment', 'Training', 'Conservation']
const STATUSES: Status[] = ['Planning', 'In Progress', 'On Hold', 'Completed']

const t = (label: string, done = false): Task => ({ id: Math.random().toString(36).slice(2), label, done })


const sampleProjects: Project[] = [
  {
    id: 'PRJ-014', name: 'Clear fallen tree at Summit Trail Km 3', category: 'Trail Maintenance', location: 'Summit Trail · Km 3', lead: 'Arthur Panot', status: 'In Progress',
    startDate: '2026-11-29', dueDate: '2026-12-02', budget: 8000, affectsTrail: true,
    description: 'Remove the large tree that fell during strong winds (see INC-1041). Hikers are detouring through a steep side path until this is cleared.',
    tasks: [t('Assess site and mark detour', true), t('Bring chainsaw team up', true), t('Cut and clear trunk'), t('Inspect trail surface and reopen')],
  },
  {
    id: 'PRJ-013', name: 'Install GPS beacons at checkpoints', category: 'Safety Equipment', location: 'Camp 2 · Ridge Junction · Summit', lead: 'Maria Maria', status: 'In Progress',
    startDate: '2026-11-10', dueDate: '2026-12-20', budget: 145000, affectsTrail: false,
    description: 'Mount solar-powered GPS beacons at three checkpoints so hiker check-ins update the live map automatically.',
    tasks: [t('Order 3 beacon units', true), t('Install at Camp 2', true), t('Install at Ridge Junction'), t('Install at Summit'), t('Connect beacons to dashboard')],
  },
  {
    id: 'PRJ-012', name: 'Repair Waterfall Camp footbridge', category: 'Infrastructure', location: 'Waterfall Camp', lead: 'Carlos Yulo', status: 'Planning',
    startDate: '2026-12-08', dueDate: '2027-01-15', budget: 92000, affectsTrail: true,
    description: 'Replace rotting planks and handrails on the footbridge before the rainy season peaks.',
    tasks: [t('Structural inspection'), t('Get material quotes'), t('Schedule bridge closure'), t('Replace planks and handrails')],
  },
  {
    id: 'PRJ-011', name: 'First-aid refresher for guides', category: 'Training', location: 'Ranger Post 1 · Trailhead', lead: 'Naruto Dattebayot', status: 'In Progress',
    startDate: '2026-11-20', dueDate: '2026-12-05', budget: 18500, affectsTrail: false,
    description: 'Two-day refresher on wound care, sprains, dehydration and radio protocol for all accredited guides.',
    tasks: [t('Book trainer', true), t('Batch 1 (10 guides)', true), t('Batch 2 (10 guides)'), t('Issue certificates')],
  },
  {
    id: 'PRJ-010', name: 'Mossy Forest reforestation drive', category: 'Conservation', location: 'Mossy Forest Section', lead: 'Mama mo Blue', status: 'On Hold',
    startDate: '2026-10-15', dueDate: '2026-11-28', budget: 35000, affectsTrail: false,
    description: 'Plant 500 native seedlings with volunteer groups. Paused due to continuous heavy rain.',
    tasks: [t('Source 500 seedlings', true), t('Coordinate volunteer groups', true), t('Planting day'), t('Follow-up survival check')],
  },
  {
    id: 'PRJ-009', name: 'New trail signs at Pine Loop', category: 'Infrastructure', location: 'Pine Loop Junction', lead: 'Allen Kalbo', status: 'Completed',
    startDate: '2026-10-01', dueDate: '2026-10-30', budget: 24000, affectsTrail: false,
    description: 'Replaced faded junction signs that caused hikers to take the wrong fork.',
    tasks: [t('Design signs', true), t('Fabricate', true), t('Install at junction', true)],
  },
]



const todayKey = () => new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date()) 

function daysUntil(date: string) {
  const ms = new Date(`${date}T00:00:00`).getTime() - new Date(`${todayKey()}T00:00:00`).getTime()
  return Math.round(ms / 86_400_000)
}

function progressOf(project: Project) {
  if (project.tasks.length === 0) return project.status === 'Completed' ? 100 : 0
  return Math.round((project.tasks.filter((task) => task.done).length / project.tasks.length) * 100)
}

function isOverdue(project: Project) {
  return project.status !== 'Completed' && daysUntil(project.dueDate) < 0
}

function dueLabel(project: Project) {
  if (project.status === 'Completed') return `Done · ${shortDate.format(new Date(`${project.dueDate}T00:00:00`))}`
  const d = daysUntil(project.dueDate)
  if (d < 0) return `${Math.abs(d)} day${Math.abs(d) === 1 ? '' : 's'} overdue`
  if (d === 0) return 'Due today'
  if (d === 1) return 'Due tomorrow'
  return `Due in ${d} days`
}

const statusStyles: Record<Status, { pill: string; dot: string; bar: string }> = {
  Planning: { pill: 'bg-[#EEF2FF] text-[#4F46E5] border-[#e0e5fb]', dot: 'bg-[#6366F1]', bar: 'bg-[#818CF8]' },
  'In Progress': { pill: 'bg-[#ECFDF5] text-[#047857] border-[#d6f1e0]', dot: 'bg-[#10B981]', bar: 'bg-[#10B981]' },
  'On Hold': { pill: 'bg-[#FFFBF2] text-[#A16207] border-[#f2e5c7]', dot: 'bg-[#E0A63A]', bar: 'bg-[#E0A63A]' },
  Completed: { pill: 'bg-[#f3f5f4] text-[#5f6f66] border-[#e5ebe7]', dot: 'bg-[#9aa69e]', bar: 'bg-[#9aa69e]' },
}

const categoryStyles: Record<Category, string> = {
  'Trail Maintenance': 'bg-[#ECFDF5] text-[#047857]',
  Infrastructure: 'bg-[#FFF0E1] text-[#B9652D]',
  'Safety Equipment': 'bg-[#FCE9E6] text-[#B94E45]',
  Training: 'bg-[#E0F2FE] text-[#0369A1]',
  Conservation: 'bg-[#F0FDF4] text-[#3F7D3A]',
}

function StatusBadge({ status }: { status: Status }) {
  const style = statusStyles[status]
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.pill}`}>
      <i className={`size-1.5 rounded-full ${style.dot}`} />{status}
    </span>
  )
}

function CategoryBadge({ category }: { category: Category }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold ${categoryStyles[category]}`}>{category}</span>
}

function ProgressBar({ value, status }: { value: number; status: Status }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#eef3ef]" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={`h-full rounded-full transition-all ${statusStyles[status].bar}`} style={{ width: `${value}%` }} />
    </div>
  )
}



const emptyForm = { name: '', category: 'Trail Maintenance' as Category, location: '', lead: '', startDate: '', dueDate: '', budget: 0, affectsTrail: false, description: '', tasksText: '' }

export default function Projects() {
  const [collapsed, setCollapsed] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [projects, setProjects] = useState<Project[]>(sampleProjects)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | Status>('All')
  const [categoryFilter, setCategoryFilter] = useState<'All' | Category>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [newTask, setNewTask] = useState('')

 
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setSelectedId(null); setFormOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const counts = useMemo(() => ({
    active: projects.filter((p) => p.status === 'In Progress').length,
    planning: projects.filter((p) => p.status === 'Planning').length,
    affecting: projects.filter((p) => p.affectsTrail && p.status !== 'Completed').length,
    budget: projects.filter((p) => p.status !== 'Completed').reduce((sum, p) => sum + p.budget, 0),
  }), [projects])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      if (statusFilter !== 'All' && p.status !== statusFilter) return false
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false
      if (!q) return true
      return [p.id, p.name, p.location, p.lead, p.category].some((field) => field.toLowerCase().includes(q))
    })
  }, [projects, query, statusFilter, categoryFilter])

  const selected = projects.find((p) => p.id === selectedId) ?? null

  
  const updateProject = (id: string, change: (p: Project) => Project) => {
    setProjects((list) => list.map((p) => (p.id === id ? change(p) : p)))
  }

  const toggleTask = (projectId: string, taskId: string) => {
    updateProject(projectId, (p) => {
      const tasks = p.tasks.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task))
      const allDone = tasks.length > 0 && tasks.every((task) => task.done)
      
      const status: Status = allDone ? 'Completed' : p.status === 'Completed' ? 'In Progress' : p.status
      return { ...p, tasks, status }
    })
  }

  const addTask = (event: FormEvent) => {
    event.preventDefault()
    if (!selected || !newTask.trim()) return
    updateProject(selected.id, (p) => ({ ...p, tasks: [...p.tasks, t(newTask.trim())], status: p.status === 'Completed' ? 'In Progress' : p.status }))
    setNewTask('')
  }

  const submitProject = (event: FormEvent) => {
    event.preventDefault()
    const nextNumber = Math.max(0, ...projects.map((p) => Number(p.id.split('-')[1]) || 0)) + 1
    const newProject: Project = {
      id: `PRJ-${String(nextNumber).padStart(3, '0')}`,
      name: form.name.trim(),
      category: form.category,
      location: form.location.trim(),
      lead: form.lead.trim() || 'Unassigned',
      status: 'Planning',
      startDate: form.startDate || todayKey(),
      dueDate: form.dueDate,
      budget: form.budget,
      affectsTrail: form.affectsTrail,
      description: form.description.trim(),
      tasks: form.tasksText.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => t(line)),
    }
    
    setProjects((list) => [newProject, ...list])
    setForm(emptyForm)
    setFormOpen(false)
  }

  const summary = [
    { label: 'Active Projects', value: String(counts.active), note: 'Work happening now', icon: 'play' as const, card: 'border-[#d7efdf] bg-[#ECFDF5]', iconBox: 'bg-white/80 text-[#059669]', filter: 'In Progress' as const },
    { label: 'In Planning', value: String(counts.planning), note: 'Scheduled, not started', icon: 'calendar' as const, card: 'border-[#e0e5fb] bg-[#F7F8FF]', iconBox: 'bg-[#EEF2FF] text-[#4F46E5]', filter: 'Planning' as const },
    { label: 'Affecting Trails', value: String(counts.affecting), note: 'Closures or detours', icon: 'warning' as const, card: 'border-[#f4dfcc] bg-[#FFFAF5]', iconBox: 'bg-[#FFF0E1] text-[#C87832]', filter: null },
    { label: 'Open Budget', value: peso.format(counts.budget), note: 'Not yet completed', icon: 'coins' as const, card: 'border-[#e6eee8] bg-white', iconBox: 'bg-[#f1f4f2] text-[#5f6f66]', filter: null },
  ]

  const inputClass = 'h-10 w-full rounded-lg border border-[#e2e9e5] bg-white px-3 text-[13px] text-[#263b30] outline-none transition-colors placeholder:text-[#a5b1aa] focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/15'
  const labelClass = 'mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]'

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#19332a] md:flex">
      <Sidebar
        variant="default"
        activeNav="Projects"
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
              <h1 className="truncate text-[17px] font-bold tracking-[-0.02em] text-[#263b30] sm:text-[19px]">Projects</h1>
              <p className="mt-1 hidden text-[10px] text-[#91a097] sm:block">Trail work, facilities &amp; safety programs · Mt. Megatong</p>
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
         
          <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4" aria-label="Project summary">
            {summary.map((item) => {
              const content = (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[11px] font-medium text-[#718078]">{item.label}</p>
                    <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${item.iconBox}`}><Icon name={item.icon} className="size-4" /></span>
                  </div>
                  <p className="mt-1 truncate text-[22px] font-bold leading-none tracking-[-0.04em] text-[#20372b]">{item.value}</p>
                  <p className="mt-2 text-[10px] text-[#98a59c]">{item.note}</p>
                </>
              )
              const cls = `min-h-[104px] rounded-xl border p-3.5 text-left sm:p-4 ${item.card}`
              return item.filter
                ? <button key={item.label} type="button" onClick={() => setStatusFilter(item.filter!)} className={`${cls} transition-shadow hover:shadow-sm ${statusFilter === item.filter ? 'ring-2 ring-[#10B981]/30' : ''}`}>{content}</button>
                : <article key={item.label} className={cls}>{content}</article>
            })}
          </section>

          
          <section className="rounded-xl border border-[#e6eee8] bg-white" aria-label="Project list">
           
            <div className="flex flex-col gap-3 border-b border-[#eef3ef] p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-1 rounded-lg bg-[#f3f7f4] p-1">
                {(['All', ...STATUSES] as const).map((s) => (
                  <button key={s} type="button" onClick={() => setStatusFilter(s)}
                    className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors ${statusFilter === s ? 'bg-white text-[#059669] shadow-sm' : 'text-[#718078] hover:text-[#31483b]'}`}>{s}</button>
                ))}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="relative block sm:w-60">
                  <span className="sr-only">Search projects</span>
                  <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#a5b1aa]" />
                  <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search project, location, lead…" className={`${inputClass} pl-9`} />
                </label>
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value as 'All' | Category)} className={`${inputClass} sm:w-44`} aria-label="Filter by category">
                  <option value="All">All categories</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <button type="button" onClick={() => setFormOpen(true)} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#047857]">
                  <Icon name="plus" className="size-4" />New project
                </button>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="px-4 py-14 text-center">
                <p className="text-[14px] font-semibold text-[#31443a]">No projects found</p>
                <p className="mt-1 text-[12px] text-[#98a59c]">Try a different search or clear the filters.</p>
                <button type="button" onClick={() => { setQuery(''); setStatusFilter('All'); setCategoryFilter('All') }} className="mt-4 text-[12px] font-semibold text-[#059669] hover:underline">Clear filters</button>
              </div>
            ) : (
              <div className="grid gap-3 p-4 md:grid-cols-2 2xl:grid-cols-3">
                {filtered.map((p) => {
                  const progress = progressOf(p)
                  const overdue = isOverdue(p)
                  const doneCount = p.tasks.filter((task) => task.done).length
                  return (
                    <button key={p.id} type="button" onClick={() => setSelectedId(p.id)} className="flex flex-col rounded-xl border border-[#edf2ee] p-4 text-left transition-all hover:border-[#d7efdf] hover:shadow-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <CategoryBadge category={p.category} />
                          {p.affectsTrail && p.status !== 'Completed' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0E1] px-2 py-0.5 text-[10px] font-semibold text-[#B9652D]"><Icon name="warning" className="size-3" />Trail impact</span>
                          )}
                        </div>
                        <StatusBadge status={p.status} />
                      </div>
                      <p className="mt-3 text-[14px] font-semibold leading-snug text-[#263b30]">{p.name}</p>
                      <p className="mt-1 flex items-center gap-1.5 truncate text-[11.5px] text-[#7d8c83]"><Icon name="pin" className="size-3.5 shrink-0 text-[#a5b1aa]" />{p.location}</p>

                      <div className="mt-4">
                        <div className="mb-1.5 flex items-center justify-between text-[11px]">
                          <span className="text-[#7d8c83]">{doneCount}/{p.tasks.length} tasks</span>
                          <span className="font-semibold text-[#31443a]">{progress}%</span>
                        </div>
                        <ProgressBar value={progress} status={p.status} />
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#f1f5f2] pt-3 text-[11px]">
                        <span className="flex min-w-0 items-center gap-1.5 truncate text-[#5b6b62]"><Icon name="user" className="size-3.5 shrink-0 text-[#a5b1aa]" />{p.lead}</span>
                        <span className={`shrink-0 font-medium ${overdue ? 'text-[#B94E45]' : 'text-[#7d8c83]'}`}>{dueLabel(p)}</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </section>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6eee8] pt-4 text-[9px] text-[#99a79e]">
            <span>© 2025 LANDAS Admin</span>
            <span>Showing {filtered.length} of {projects.length} projects</span>
          </footer>
        </main>
      </div>

      
      {selected && (() => {
        const progress = progressOf(selected)
        const overdue = isOverdue(selected)
        return (
          <div className="fixed inset-0 z-50 flex justify-end">
            <button type="button" className="absolute inset-0 bg-slate-950/25" aria-label="Close details" onClick={() => setSelectedId(null)} />
            <aside className="relative flex h-full w-full max-w-[440px] flex-col bg-white shadow-xl" role="dialog" aria-modal="true" aria-label={selected.name}>
              <div className="flex items-start justify-between gap-3 border-b border-[#eef3ef] p-5">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#98a59c]">{selected.id}</p>
                  <h2 className="mt-1 text-[17px] font-bold leading-snug tracking-[-0.02em] text-[#263b30]">{selected.name}</h2>
                  <div className="mt-2 flex flex-wrap gap-1.5"><CategoryBadge category={selected.category} /><StatusBadge status={selected.status} /></div>
                </div>
                <button type="button" onClick={() => setSelectedId(null)} className="grid size-8 shrink-0 place-items-center rounded-lg text-[#8b988f] hover:bg-[#f4f8f5]" aria-label="Close"><Icon name="x" className="size-4" /></button>
              </div>

              <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5">
                {selected.affectsTrail && selected.status !== 'Completed' && (
                  <p className="flex gap-2 rounded-lg border border-[#f4dfcc] bg-[#FFFAF5] p-3 text-[12px] leading-relaxed text-[#8e5a2b]">
                    <Icon name="warning" className="mt-0.5 size-4 shrink-0" />
                    This project affects a trail. Hikers may face a closure or detour at {selected.location}.
                  </p>
                )}

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[12px]">
                    <span className="font-medium text-[#5b6b62]">Progress</span>
                    <span className="font-bold text-[#263b30]">{progress}%</span>
                  </div>
                  <ProgressBar value={progress} status={selected.status} />
                </div>

                <dl className="grid grid-cols-2 gap-4 text-[12.5px]">
                  {[
                    { icon: 'user' as const, label: 'Project lead', value: selected.lead },
                    { icon: 'pin' as const, label: 'Location', value: selected.location },
                    { icon: 'calendar' as const, label: 'Timeline', value: `${shortDate.format(new Date(`${selected.startDate}T00:00:00`))} – ${shortDate.format(new Date(`${selected.dueDate}T00:00:00`))}` },
                    { icon: 'coins' as const, label: 'Budget', value: peso.format(selected.budget) },
                  ].map((row) => (
                    <div key={row.label} className="flex min-w-0 items-start gap-2.5">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f3f7f4] text-[#6d7d74]"><Icon name={row.icon} className="size-4" /></span>
                      <div className="min-w-0">
                        <dt className="text-[10.5px] text-[#98a59c]">{row.label}</dt>
                        <dd className="font-medium leading-snug text-[#31443a]">{row.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
                <p className={`-mt-3 text-[11.5px] font-medium ${overdue ? 'text-[#B94E45]' : 'text-[#7d8c83]'}`}>{dueLabel(selected)}</p>

                {selected.description && (
                  <div>
                    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#a2b1a7]">About</p>
                    <p className="rounded-lg bg-[#f8fbf9] p-3 text-[12.5px] leading-relaxed text-[#4f6158]">{selected.description}</p>
                  </div>
                )}

                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#a2b1a7]">Tasks</p>
                  <ul className="grid gap-1">
                    {selected.tasks.map((task) => (
                      <li key={task.id}>
                        <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 hover:bg-[#f8fbf9]">
                          <input type="checkbox" checked={task.done} onChange={() => toggleTask(selected.id, task.id)} className="size-4 accent-[#059669]" />
                          <span className={`text-[12.5px] ${task.done ? 'text-[#a2b1a7] line-through' : 'text-[#31443a]'}`}>{task.label}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                  <form onSubmit={addTask} className="mt-2 flex gap-2">
                    <input value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Add a task…" className={inputClass} />
                    <button type="submit" className="h-10 shrink-0 rounded-lg border border-[#d7efdf] px-3 text-[12px] font-semibold text-[#059669] hover:bg-[#ECFDF5]">Add</button>
                  </form>
                </div>
              </div>

              <div className="flex gap-2 border-t border-[#eef3ef] p-4">
                {selected.status === 'Planning' && (
                  <button type="button" onClick={() => updateProject(selected.id, (p) => ({ ...p, status: 'In Progress' }))} className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#059669] text-[13px] font-semibold text-white hover:bg-[#047857]"><Icon name="play" className="size-4" />Start project</button>
                )}
                {selected.status === 'In Progress' && (
                  <button type="button" onClick={() => updateProject(selected.id, (p) => ({ ...p, status: 'On Hold' }))} className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-[#f2e5c7] bg-[#FFFBF2] text-[13px] font-semibold text-[#A16207] hover:bg-[#FFF2D8]"><Icon name="pause" className="size-4" />Put on hold</button>
                )}
                {selected.status === 'On Hold' && (
                  <button type="button" onClick={() => updateProject(selected.id, (p) => ({ ...p, status: 'In Progress' }))} className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#059669] text-[13px] font-semibold text-white hover:bg-[#047857]"><Icon name="play" className="size-4" />Resume</button>
                )}
                {selected.status !== 'Completed' ? (
                  <button type="button" onClick={() => updateProject(selected.id, (p) => ({ ...p, status: 'Completed', tasks: p.tasks.map((task) => ({ ...task, done: true })) }))} className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-[#d7efdf] text-[13px] font-semibold text-[#047857] hover:bg-[#ECFDF5]"><Icon name="check" className="size-4" />Mark complete</button>
                ) : (
                  <button type="button" onClick={() => updateProject(selected.id, (p) => ({ ...p, status: 'In Progress' }))} className="h-10 flex-1 rounded-lg border border-[#e2e9e5] text-[13px] font-semibold text-[#5b6b62] hover:bg-[#f4f8f5]">Reopen project</button>
                )}
              </div>
            </aside>
          </div>
        )
      })()}

      
      {formOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <button type="button" className="absolute inset-0 bg-slate-950/25" aria-label="Close form" onClick={() => setFormOpen(false)} />
          <form onSubmit={submitProject} className="relative max-h-full w-full max-w-[560px] overflow-y-auto rounded-xl bg-white shadow-xl" role="dialog" aria-modal="true" aria-label="New project">
            <div className="flex items-center justify-between border-b border-[#eef3ef] p-5">
              <h2 className="text-[16px] font-bold text-[#263b30]">New project</h2>
              <button type="button" onClick={() => setFormOpen(false)} className="grid size-8 place-items-center rounded-lg text-[#8b988f] hover:bg-[#f4f8f5]" aria-label="Close"><Icon name="x" className="size-4" /></button>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className={labelClass}>Project name</span>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Repair Camp 2 water tank" className={inputClass} />
              </label>
              <label>
                <span className={labelClass}>Category</span>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Category })} className={inputClass}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label>
                <span className={labelClass}>Project lead</span>
                <input value={form.lead} onChange={(e) => setForm({ ...form, lead: e.target.value })} placeholder="e.g. Allen Kalbo" className={inputClass} />
              </label>
              <label className="sm:col-span-2">
                <span className={labelClass}>Location</span>
                <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Campsite 2" className={inputClass} />
              </label>
              <label>
                <span className={labelClass}>Start date</span>
                <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className={inputClass} />
              </label>
              <label>
                <span className={labelClass}>Due date</span>
                <input type="date" required min={form.startDate || undefined} value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className={inputClass} />
              </label>
              <label>
                <span className={labelClass}>Budget (₱)</span>
                <input type="number" min={0} step={500} value={form.budget} onChange={(e) => setForm({ ...form, budget: Math.max(0, Number(e.target.value)) })} className={inputClass} />
              </label>
              <label className="flex items-end">
                <span className="flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-lg border border-[#e2e9e5] px-3 text-[12.5px] text-[#31443a]">
                  <input type="checkbox" checked={form.affectsTrail} onChange={(e) => setForm({ ...form, affectsTrail: e.target.checked })} className="size-4 accent-[#059669]" />
                  Affects a trail (closure / detour)
                </span>
              </label>
              <label className="sm:col-span-2">
                <span className={labelClass}>Description</span>
                <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What needs to be done and why…" className={`${inputClass} h-auto py-2.5`} />
              </label>
              <label className="sm:col-span-2">
                <span className={labelClass}>Tasks <span className="font-normal text-[#a2b1a7]">(one per line)</span></span>
                <textarea rows={4} value={form.tasksText} onChange={(e) => setForm({ ...form, tasksText: e.target.value })} placeholder={'Inspect site\nBuy materials\nDo the repair'} className={`${inputClass} h-auto py-2.5`} />
              </label>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#eef3ef] p-4">
              <button type="button" onClick={() => setFormOpen(false)} className="h-10 rounded-lg border border-[#e2e9e5] px-4 text-[13px] font-semibold text-[#5b6b62] hover:bg-[#f4f8f5]">Cancel</button>
              <button type="submit" className="h-10 rounded-lg bg-[#059669] px-4 text-[13px] font-semibold text-white hover:bg-[#047857]">Create project</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}