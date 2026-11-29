import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import Sidebar from './Sidebar.tsx'



type IconName = 'menu' | 'bell' | 'search' | 'plus' | 'users' | 'shield' | 'moon' | 'calendar' | 'pin' | 'phone' | 'mail' | 'x' | 'grid' | 'list'

const iconPaths: Record<IconName, string[]> = {
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  bell: ['M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9', 'M10 21h4'],
  search: ['M11 19a8 8 0 100-16 8 8 0 000 16z', 'M21 21l-4.3-4.3'],
  plus: ['M12 5v14', 'M5 12h14'],
  users: ['M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M10 11a4 4 0 100-8 4 4 0 000 8z', 'M20 21v-2a4 4 0 00-3-3.87', 'M16 3.13a4 4 0 010 7.75'],
  shield: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'M9 12l2 2 4-4'],
  moon: ['M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z'],
  calendar: ['M4 5h16v16H4z', 'M16 3v4', 'M8 3v4', 'M4 10h16'],
  pin: ['M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z', 'M12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z'],
  phone: ['M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z'],
  mail: ['M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z', 'M22 6l-10 7L2 6'],
  x: ['M18 6L6 18', 'M6 6l12 12'],
  grid: ['M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7z'],
  list: ['M8 6h13', 'M8 12h13', 'M8 18h13', 'M3 6h.01', 'M3 12h.01', 'M3 18h.01'],
}

function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name].map((path) => <path key={path} d={path} />)}</svg>
}



const TIME_ZONE = 'Asia/Manila'
const dateFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'short', day: 'numeric', year: 'numeric' })
const timeFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit', hour12: true })
const joinedFormat = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'short', year: 'numeric' })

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



type Role = 'Administrator' | 'Ranger' | 'Guide' | 'Rescue' | 'Medic'
type DutyStatus = 'On Duty' | 'Off Duty' | 'On Leave'

type Member = {
  id: string
  name: string
  role: Role
  status: DutyStatus
  station: string
  phone: string
  email: string
  joinedAt: string 
}

const ROLES: Role[] = ['Administrator', 'Ranger', 'Guide', 'Rescue', 'Medic']
const STATUSES: DutyStatus[] = ['On Duty', 'Off Duty', 'On Leave']

const sampleMembers: Member[] = [
  { id: 'TM-001', name: 'Carl Christian Cubid', role: 'Administrator', status: 'On Duty', station: 'Command Center', phone: '0917 123 4501', email: 'saba@landas.ph', joinedAt: '2023-02-01' },
  { id: 'TM-002', name: 'John Paul Tomol', role: 'Ranger', status: 'On Duty', station: 'Ranger Post 1 · Trailhead', phone: '0917 123 4502', email: 'tomjons@landas.ph', joinedAt: '2023-06-15' },
  { id: 'TM-003', name: 'Jhon Paul Pikitan', role: 'Guide', status: 'On Duty', station: 'Mossy Forest Section', phone: '0917 123 4503', email: 'pikits@landas.ph', joinedAt: '2024-01-10' },
  { id: 'TM-004', name: 'Christian Reambonanza', role: 'Rescue', status: 'On Duty', station: 'Ridge Junction', phone: '0917 123 4504', email: 'nidoy@landas.ph', joinedAt: '2023-09-03' },
  { id: 'TM-005', name: 'Cris Banquil', role: 'Medic', status: 'Off Duty', station: 'Campsite 2 Aid Station', phone: '0917 123 4505', email: 'princess@landas.ph', joinedAt: '2024-03-22' },
  { id: 'TM-006', name: 'Arnz Paderes', role: 'Ranger', status: 'Off Duty', station: 'Ranger Post 3 · Summit', phone: '0917 123 4506', email: 'arnz@landas.ph', joinedAt: '2022-11-08' },
  { id: 'TM-007', name: 'Justin Nabunturan Ong', role: 'Guide', status: 'On Leave', station: 'Summit Trail', phone: '0917 123 4507', email: 'Ongback@landas.ph', joinedAt: '2024-07-01' },
  { id: 'TM-008', name: 'Gheeleace Pepe', role: 'Rescue', status: 'On Duty', station: 'Ranger Post 2', phone: '0917 123 4508', email: 'geeleace@landas.ph', joinedAt: '2025-01-15' },
]



function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

const roleStyles: Record<Role, string> = {
  Administrator: 'bg-[#EEF2FF] text-[#4F46E5]',
  Ranger: 'bg-[#ECFDF5] text-[#047857]',
  Guide: 'bg-[#FEF3C7] text-[#A16207]',
  Rescue: 'bg-[#FCE9E6] text-[#B94E45]',
  Medic: 'bg-[#E0F2FE] text-[#0369A1]',
}

const avatarStyles: Record<Role, string> = {
  Administrator: 'bg-[#E0E7FF] text-[#4338CA]',
  Ranger: 'bg-[#dff4e7] text-[#267749]',
  Guide: 'bg-[#FDECC8] text-[#92400E]',
  Rescue: 'bg-[#FBDDD8] text-[#A33F36]',
  Medic: 'bg-[#D6EEFC] text-[#075985]',
}

const statusStyles: Record<DutyStatus, { pill: string; dot: string }> = {
  'On Duty': { pill: 'bg-[#ECFDF5] text-[#047857] border-[#d6f1e0]', dot: 'bg-[#10B981]' },
  'Off Duty': { pill: 'bg-[#f6f8f7] text-[#5f6f66] border-[#e5ebe7]', dot: 'bg-[#9aa69e]' },
  'On Leave': { pill: 'bg-[#FFFBF2] text-[#A16207] border-[#f2e5c7]', dot: 'bg-[#E0A63A]' },
}

function RoleBadge({ role }: { role: Role }) {
  return <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${roleStyles[role]}`}>{role}</span>
}

function StatusBadge({ status }: { status: DutyStatus }) {
  const style = statusStyles[status]
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style.pill}`}>
      <i className={`size-1.5 rounded-full ${style.dot}`} />{status}
    </span>
  )
}

function Avatar({ member, size = 'md' }: { member: Member; size?: 'md' | 'lg' }) {
  const sizing = size === 'lg' ? 'size-14 text-[16px]' : 'size-10 text-[12px]'
  return <span className={`grid shrink-0 place-items-center rounded-full font-bold ${sizing} ${avatarStyles[member.role]}`} aria-hidden="true">{getInitials(member.name)}</span>
}



const emptyForm = { name: '', role: 'Ranger' as Role, status: 'On Duty' as DutyStatus, station: '', phone: '', email: '' }

export default function TeamMembers() {
  const [collapsed, setCollapsed] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const [members, setMembers] = useState<Member[]>(sampleMembers)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<'All' | Role>('All')
  const [statusFilter, setStatusFilter] = useState<'All' | DutyStatus>('All')
  const [view, setView] = useState<'grid' | 'list'>('grid')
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

  const counts = useMemo(() => ({
    total: members.length,
    onDuty: members.filter((m) => m.status === 'On Duty').length,
    offDuty: members.filter((m) => m.status === 'Off Duty').length,
    onLeave: members.filter((m) => m.status === 'On Leave').length,
  }), [members])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return members.filter((m) => {
      if (roleFilter !== 'All' && m.role !== roleFilter) return false
      if (statusFilter !== 'All' && m.status !== statusFilter) return false
      if (!q) return true
      return [m.id, m.name, m.station, m.email, m.role].some((field) => field.toLowerCase().includes(q))
    })
  }, [members, query, roleFilter, statusFilter])

  const selected = members.find((m) => m.id === selectedId) ?? null

  const updateStatus = (id: string, status: DutyStatus) => {
   
    setMembers((list) => list.map((m) => (m.id === id ? { ...m, status } : m)))
  }

  const removeMember = (id: string) => {
    if (!window.confirm('Remove this team member?')) return
   
    setMembers((list) => list.filter((m) => m.id !== id))
    setSelectedId(null)
  }

  const submitMember = (event: FormEvent) => {
    event.preventDefault()
    const nextNumber = Math.max(0, ...members.map((m) => Number(m.id.split('-')[1]) || 0)) + 1
    const newMember: Member = {
      ...form,
      id: `TM-${String(nextNumber).padStart(3, '0')}`,
      name: form.name.trim(),
      station: form.station.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      joinedAt: new Date().toISOString(),
    }
   
    setMembers((list) => [newMember, ...list])
    setForm(emptyForm)
    setFormOpen(false)
  }

  const summary = [
    { label: 'Total Members', value: counts.total, note: 'Across all stations', icon: 'users' as const, card: 'border-[#d7efdf] bg-[#ECFDF5]', iconBox: 'bg-white/80 text-[#059669]', filter: 'All' as const },
    { label: 'On Duty', value: counts.onDuty, note: 'Active on the mountain', icon: 'shield' as const, card: 'border-[#d7efdf] bg-white', iconBox: 'bg-[#ECFDF5] text-[#059669]', filter: 'On Duty' as const },
    { label: 'Off Duty', value: counts.offDuty, note: 'Resting / off shift', icon: 'moon' as const, card: 'border-[#e6eee8] bg-white', iconBox: 'bg-[#f1f4f2] text-[#5f6f66]', filter: 'Off Duty' as const },
    { label: 'On Leave', value: counts.onLeave, note: 'Unavailable this week', icon: 'calendar' as const, card: 'border-[#f2e5c7] bg-[#FFFBF2]', iconBox: 'bg-[#FFF2D8] text-[#B7791F]', filter: 'On Leave' as const },
  ]

  const inputClass = 'h-10 w-full rounded-lg border border-[#e2e9e5] bg-white px-3 text-[13px] text-[#263b30] outline-none transition-colors placeholder:text-[#a5b1aa] focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/15'

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#19332a] md:flex">
      <Sidebar
        variant="default"
        activeNav="Team members"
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
              <h1 className="truncate text-[17px] font-bold tracking-[-0.02em] text-[#263b30] sm:text-[19px]">Team Members</h1>
              <p className="mt-1 hidden text-[10px] text-[#91a097] sm:block">Rangers, guides &amp; responders · Mt. Megatong regional operations</p>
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
         
          <section className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4" aria-label="Team summary">
            {summary.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setStatusFilter(item.filter)}
                className={`min-h-[104px] rounded-xl border p-3.5 text-left transition-shadow hover:shadow-sm sm:p-4 ${item.card} ${statusFilter === item.filter ? 'ring-2 ring-[#10B981]/30' : ''}`}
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

          
          <section className="rounded-xl border border-[#e6eee8] bg-white" aria-label="Team member list">
            
            <div className="flex flex-col gap-3 border-b border-[#eef3ef] p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-1 rounded-lg bg-[#f3f7f4] p-1">
                {(['All', ...ROLES] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleFilter(r)}
                    className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors ${roleFilter === r ? 'bg-white text-[#059669] shadow-sm' : 'text-[#718078] hover:text-[#31483b]'}`}
                  >{r}</button>
                ))}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="relative block sm:w-60">
                  <span className="sr-only">Search members</span>
                  <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#a5b1aa]" />
                  <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, station, email…" className={`${inputClass} pl-9`} />
                </label>
                <div className="flex gap-2">
                  <div className="flex rounded-lg border border-[#e2e9e5] p-0.5" role="group" aria-label="Layout">
                    {(['grid', 'list'] as const).map((v) => (
                      <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} aria-label={v === 'grid' ? 'Card view' : 'List view'}
                        className={`grid size-9 place-items-center rounded-md transition-colors ${view === v ? 'bg-[#ECFDF5] text-[#059669]' : 'text-[#8b988f] hover:text-[#31483b]'}`}>
                        <Icon name={v} className="size-4" />
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={() => setFormOpen(true)} className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#047857] sm:flex-none">
                    <Icon name="plus" className="size-4" />Add member
                  </button>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="px-4 py-14 text-center">
                <p className="text-[14px] font-semibold text-[#31443a]">No team members found</p>
                <p className="mt-1 text-[12px] text-[#98a59c]">Try a different search or clear the filters.</p>
                <button type="button" onClick={() => { setQuery(''); setRoleFilter('All'); setStatusFilter('All') }} className="mt-4 text-[12px] font-semibold text-[#059669] hover:underline">Clear filters</button>
              </div>
            ) : view === 'grid' ? (
              
              <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {filtered.map((m) => (
                  <button key={m.id} type="button" onClick={() => setSelectedId(m.id)} className="rounded-xl border border-[#edf2ee] p-4 text-left transition-all hover:border-[#d7efdf] hover:shadow-sm">
                    <div className="flex items-start gap-3">
                      <Avatar member={m} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-semibold text-[#263b30]">{m.name}</p>
                        <p className="mt-0.5 text-[10.5px] text-[#98a59c]">{m.id}</p>
                      </div>
                      <StatusBadge status={m.status} />
                    </div>
                    <div className="mt-3 flex items-center gap-2"><RoleBadge role={m.role} /></div>
                    <p className="mt-3 flex items-center gap-1.5 truncate text-[11.5px] text-[#5b6b62]"><Icon name="pin" className="size-3.5 shrink-0 text-[#a5b1aa]" />{m.station}</p>
                    <p className="mt-1 flex items-center gap-1.5 truncate text-[11.5px] text-[#5b6b62]"><Icon name="phone" className="size-3.5 shrink-0 text-[#a5b1aa]" />{m.phone}</p>
                  </button>
                ))}
              </div>
            ) : (
              
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-[12px]">
                  <thead>
                    <tr className="border-b border-[#eef3ef] text-[10px] font-bold uppercase tracking-[0.08em] text-[#a2b1a7]">
                      <th className="px-4 py-3 font-bold">Member</th>
                      <th className="px-4 py-3 font-bold">Role</th>
                      <th className="px-4 py-3 font-bold">Station</th>
                      <th className="px-4 py-3 font-bold">Contact</th>
                      <th className="px-4 py-3 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((m) => (
                      <tr key={m.id} onClick={() => setSelectedId(m.id)} className="cursor-pointer border-b border-[#f1f5f2] transition-colors last:border-0 hover:bg-[#f8fbf9]">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar member={m} />
                            <div>
                              <p className="font-semibold text-[#263b30]">{m.name}</p>
                              <p className="mt-0.5 text-[10.5px] text-[#98a59c]">{m.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3"><RoleBadge role={m.role} /></td>
                        <td className="px-4 py-3 text-[#5b6b62]">{m.station}</td>
                        <td className="px-4 py-3 text-[#5b6b62]">
                          <p>{m.phone}</p>
                          <p className="mt-0.5 text-[10.5px] text-[#98a59c]">{m.email}</p>
                        </td>
                        <td className="px-4 py-3"><StatusBadge status={m.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6eee8] pt-4 text-[9px] text-[#99a79e]">
            <span>© 2025 LANDAS Admin</span>
            <span>Showing {filtered.length} of {members.length} members</span>
          </footer>
        </main>
      </div>

    
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button type="button" className="absolute inset-0 bg-slate-950/25" aria-label="Close details" onClick={() => setSelectedId(null)} />
          <aside className="relative flex h-full w-full max-w-[400px] flex-col bg-white shadow-xl" role="dialog" aria-modal="true" aria-label={selected.name}>
            <div className="flex justify-end p-3">
              <button type="button" onClick={() => setSelectedId(null)} className="grid size-8 place-items-center rounded-lg text-[#8b988f] hover:bg-[#f4f8f5]" aria-label="Close"><Icon name="x" className="size-4" /></button>
            </div>

            <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-5 pb-5">
              <div className="flex flex-col items-center text-center">
                <Avatar member={selected} size="lg" />
                <h2 className="mt-3 text-[17px] font-bold tracking-[-0.02em] text-[#263b30]">{selected.name}</h2>
                <p className="mt-0.5 text-[11px] text-[#98a59c]">{selected.id} · Joined {joinedFormat.format(new Date(selected.joinedAt))}</p>
                <div className="mt-3 flex flex-wrap justify-center gap-2"><RoleBadge role={selected.role} /><StatusBadge status={selected.status} /></div>
              </div>

              <dl className="grid gap-4 text-[12.5px]">
                {[
                  { icon: 'pin' as const, label: 'Station', value: selected.station },
                  { icon: 'phone' as const, label: 'Phone', value: selected.phone },
                  { icon: 'mail' as const, label: 'Email', value: selected.email },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f3f7f4] text-[#6d7d74]"><Icon name={row.icon} className="size-4" /></span>
                    <div className="min-w-0">
                      <dt className="text-[10.5px] text-[#98a59c]">{row.label}</dt>
                      <dd className="truncate font-medium text-[#31443a]">{row.value || '—'}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#a2b1a7]">Duty status</p>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#f3f7f4] p-1">
                  {STATUSES.map((s) => (
                    <button key={s} type="button" onClick={() => updateStatus(selected.id, s)}
                      className={`rounded-md py-2 text-[11.5px] font-medium transition-colors ${selected.status === s ? 'bg-white text-[#059669] shadow-sm' : 'text-[#718078] hover:text-[#31483b]'}`}>{s}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2 border-t border-[#eef3ef] p-4">
              <a href={`tel:${selected.phone.replace(/\s/g, '')}`} className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#059669] text-[13px] font-semibold text-white hover:bg-[#047857]"><Icon name="phone" className="size-4" />Call</a>
              <button type="button" onClick={() => removeMember(selected.id)} className="h-10 rounded-lg border border-[#f2dfdc] px-4 text-[13px] font-semibold text-[#B94E45] hover:bg-[#FFF8F7]">Remove</button>
            </div>
          </aside>
        </div>
      )}

      {formOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <button type="button" className="absolute inset-0 bg-slate-950/25" aria-label="Close form" onClick={() => setFormOpen(false)} />
          <form onSubmit={submitMember} className="relative max-h-full w-full max-w-[520px] overflow-y-auto rounded-xl bg-white shadow-xl" role="dialog" aria-modal="true" aria-label="Add team member">
            <div className="flex items-center justify-between border-b border-[#eef3ef] p-5">
              <h2 className="text-[16px] font-bold text-[#263b30]">Add team member</h2>
              <button type="button" onClick={() => setFormOpen(false)} className="grid size-8 place-items-center rounded-lg text-[#8b988f] hover:bg-[#f4f8f5]" aria-label="Close"><Icon name="x" className="size-4" /></button>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Full name</span>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Juan Dela Cruz" className={inputClass} />
              </label>
              <label>
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Role</span>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })} className={inputClass}>
                  {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </label>
              <label>
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Status</span>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as DutyStatus })} className={inputClass}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Station</span>
                <input required value={form.station} onChange={(e) => setForm({ ...form, station: e.target.value })} placeholder="e.g. Ranger Post 1 · Trailhead" className={inputClass} />
              </label>
              <label>
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Phone</span>
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0917 000 0000" className={inputClass} />
              </label>
              <label>
                <span className="mb-1.5 block text-[11.5px] font-medium text-[#5b6b62]">Email</span>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@landas.ph" className={inputClass} />
              </label>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#eef3ef] p-4">
              <button type="button" onClick={() => setFormOpen(false)} className="h-10 rounded-lg border border-[#e2e9e5] px-4 text-[13px] font-semibold text-[#5b6b62] hover:bg-[#f4f8f5]">Cancel</button>
              <button type="submit" className="h-10 rounded-lg bg-[#059669] px-4 text-[13px] font-semibold text-white hover:bg-[#047857]">Add member</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}