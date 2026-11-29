import { useState, type FormEvent } from 'react'
import Sidebar from './Sidebar.tsx'

type Profile = {
  fullName: string
  workEmail: string
  staffId: string
  dispatchContact: string
  trailSector: string
  dutyShift: string
}

type IconName = 'grid' | 'users' | 'alert' | 'mountain' | 'settings' | 'help' | 'edit' | 'pin' | 'clock' | 'shield' | 'check' | 'key' | 'arrow' | 'menu' | 'close' | 'permit' | 'cloud' | 'phone' | 'chevron'

const paths: Record<IconName, string[]> = {
  grid: ['M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7z'],
  users: ['M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M10 11a4 4 0 100-8 4 4 0 000 8z', 'M20 21v-2a4 4 0 00-3-3.87', 'M16 3.13a4 4 0 010 7.75'],
  alert: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'M12 8v4', 'M12 16h.01'],
  mountain: ['M3 19l7-12 4 7 2-3 5 8H3z', 'M14 15l2 2 4-4'],
  settings: ['M12 8a4 4 0 100 8 4 4 0 000-8z', 'M19.4 15a1.7 1.7 0 00.34 1.88l.06.06-1.6 2.77-.08-.02a1.7 1.7 0 00-1.78.61l-.05.07h-3.2l-.04-.08a1.7 1.7 0 00-1.66-.98h-.1l-1.6-2.77.06-.06A1.7 1.7 0 008.1 15l-.09-.03v-3.2l.09-.03a1.7 1.7 0 00.34-1.88l-.06-.06 1.6-2.77.08.02a1.7 1.7 0 001.78-.61l.05-.07h3.2l.04.08a1.7 1.7 0 001.66.98h.1l1.6 2.77-.06.06a1.7 1.7 0 00-.34 1.88l.09.03v3.2z'],
  help: ['M9.1 9a3 3 0 015.8 1c0 2-3 3-3 3', 'M12 17h.01', 'M22 12a10 10 0 11-20 0 10 10 0 0120 0z'],
  edit: ['M12 20h9', 'M16.5 3.5a2.12 2.12 0 013 3L8 18l-4 1 1-4Z'],
  pin: ['M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0z', 'M12 10a2 2 0 100-4 2 2 0 000 4z'],
  clock: ['M12 8v4l3 2', 'M22 12a10 10 0 11-20 0 10 10 0 0120 0z'],
  shield: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'M9 12l2 2 4-4'],
  check: ['M20 6L9 17l-5-5'],
  key: ['M21 2l-2 2', 'M7.5 14.5a5 5 0 117.07-7.07L22 14.86 18.86 18l-2-2-2 2-2-2-2 2-3.36-3.36a5 5 0 01.36-.14z'],
  arrow: ['M7 17L17 7', 'M7 7h10v10'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  close: ['M18 6L6 18', 'M6 6l12 12'],
  permit: ['M8 3h8l4 4v14H4V3z', 'M8 12h8', 'M8 16h8', 'M8 8h4'],
  cloud: ['M20 16.2A4.5 4.5 0 0018 7.5h-1.1A7 7 0 104 17h13'],
  phone: ['M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.2 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.96.36 1.9.7 2.8a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.34 1.84.58 2.8.7a2 2 0 011.73 2.03z'],
  chevron: ['M6 9l6 6 6-6'],
}

function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name].map((path) => <path key={path} d={path} />)}</svg>
}

const initialProfile: Profile = {
  fullName: 'Jordan Davis',
  workEmail: 'jordan.davis@landas.ph',
  staffId: '#LND-ADM-01',
  dispatchContact: '+63 917 555 0101',
  trailSector: 'Mt. Megatong',
  dutyShift: '6:00 AM – 2:00 PM',
}

const activityItems = [
  { title: 'Verified 14 trail permits', time: '10:42 AM · Today', icon: 'permit' as const, tone: 'bg-[#ECFDF5] text-[#059669]' },
  { title: 'Closed Incident #IR-042', time: '9:18 AM · Today', icon: 'shield' as const, tone: 'bg-[#ECFDF5] text-[#059669]' },
  { title: 'Updated Summit Weather Advisory', time: '8:56 AM · Today', icon: 'cloud' as const, tone: 'bg-[#EFF8F4] text-[#32856a]' },
  { title: 'Logged manual check-in · Group #0842', time: '4:32 PM · Yesterday', icon: 'check' as const, tone: 'bg-[#F1F7E9] text-[#6d8b3e]' },
]

function ProfileField({ label, value, onChange, type = 'text', readOnly = false }: { label: string; value: string; onChange?: (value: string) => void; type?: string; readOnly?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-medium text-[#718078]">{label}</span>
      <input type={type} value={value} readOnly={readOnly} onChange={(event) => onChange?.(event.target.value)} className={`h-10 w-full rounded-lg border border-[#e3ebe5] px-3 text-[11px] text-[#31483b] outline-none transition-colors focus:border-[#10B981] ${readOnly ? 'bg-[#f8faf8] text-[#75827a]' : 'bg-white'}`} />
    </label>
  )
}

export default function ProfilePage() {
  const [profile, setProfile] = useState(initialProfile)
  const [avatar, setAvatar] = useState('')
  const [notice, setNotice] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const update = (key: keyof Profile, value: string) => {
    setProfile((current) => ({ ...current, [key]: value }))
    setNotice('')
  }

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice('Profile saved for this session only — changes are not connected to a server.')
  }

  const updateAvatar = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result)
        setNotice('Avatar preview updated. Save your profile to keep this local preview.')
      }
    }
    reader.onerror = () => setNotice('Could not read the selected image. Please try another file.')
    reader.readAsDataURL(file)
  }

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#19332a] md:flex">
      <Sidebar
        activeNav="Profile"
        collapsed={collapsed}
        mobileOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onSelect={(label) => {
          if (label === 'Overview') window.location.assign('/dashboard')
          else if (label === 'Active hikers') window.location.assign('/active-hikers')
          else if (label === 'Settings') window.location.assign('/settings')
          else setMobileNavOpen(false)
        }}
      />

      <div className="min-h-screen min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#e9efeb] bg-white/95 px-4 backdrop-blur md:px-7">
          <div className="flex items-center gap-2">
            <button type="button" className="grid size-9 place-items-center rounded-lg text-[#66776d] hover:bg-[#f4f8f5]" aria-label="Toggle navigation" onClick={() => {
              if (window.matchMedia('(min-width: 768px)').matches) setCollapsed((value) => !value)
              else setMobileNavOpen(true)
            }}><Icon name="menu" className="size-5" /></button>
            <a href="/dashboard" className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-[11px] font-medium text-[#65776c] transition-colors hover:bg-[#f4f8f5] hover:text-[#059669]"><span className="text-base leading-none">←</span>Back to Overview</a>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#d9efe1] bg-[#ECFDF5] py-1 pl-1 pr-3">
            <span className="grid size-7 place-items-center rounded-full bg-white text-[9px] font-bold text-[#267749]">JD</span>
            <span className="text-[10px] font-semibold text-[#286344]">Jordan Davis</span>
            <span className="size-1.5 rounded-full bg-[#10B981]" />
          </div>
        </header>

        <main className="mx-auto max-w-[1480px] px-4 py-5 md:px-7 md:py-7">
          <section className="overflow-hidden rounded-xl border border-[#dcefe1] bg-white" aria-label="Admin profile header">
            <div className="relative h-[110px] overflow-hidden bg-[#ECFDF5]">
              <svg className="absolute inset-0 size-full" viewBox="0 0 1200 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path d="M-50 120c100-70 170-60 240-12s145 58 230 8 145-66 232-20 147 50 224 5 150-58 260-4" fill="none" stroke="#bfe7ce" strokeWidth="1.2" />
                <path d="M-50 138c100-70 170-60 240-12s145 58 230 8 145-66 232-20 147 50 224 5 150-58 260-4" fill="none" stroke="#cbeed6" strokeWidth="1.2" />
                <path d="M-50 156c100-70 170-60 240-12s145 58 230 8 145-66 232-20 147 50 224 5 150-58 260-4" fill="none" stroke="#d4f1dd" strokeWidth="1.2" />
                <path d="M-50 42c100 70 170 60 240 12s145-58 230-8 145 66 232 20 147-50 224-5 150 58 260 4" fill="none" stroke="#d4f1dd" strokeWidth="1.2" />
                <path d="M-50 24c100 70 170 60 240 12s145-58 230-8 145 66 232 20 147-50 224-5 150 58 260 4" fill="none" stroke="#cbeed6" strokeWidth="1.2" />
              </svg>
              <span className="absolute right-8 top-6 hidden rounded-full border border-white/70 bg-white/50 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#52936b] sm:inline-flex">Trail operations profile</span>
            </div>
            <div className="flex flex-col gap-4 px-4 pb-5 sm:px-6 md:flex-row md:items-end md:justify-between">
              <div className="flex min-w-0 items-end gap-4">
                <div className="relative -mt-11 shrink-0">
                  <span className="grid size-[86px] place-items-center overflow-hidden rounded-full border-4 border-white bg-[#dff4e7] text-[22px] font-bold text-[#267749] shadow-sm">{avatar ? <img src={avatar} alt="Admin avatar" className="size-full object-cover" /> : 'JD'}</span>
                  <label className="absolute bottom-0 right-0 grid size-7 cursor-pointer place-items-center rounded-full border-2 border-white bg-[#059669] text-white shadow-sm transition-colors hover:bg-[#047857]" title="Edit profile photo">
                    <Icon name="edit" className="size-3.5" /><input type="file" accept="image/*" className="sr-only" onChange={updateAvatar} aria-label="Upload profile photo" />
                  </label>
                </div>
                <div className="min-w-0 pb-1">
                  <h1 className="truncate text-[20px] font-bold tracking-[-0.03em] text-[#20372b] sm:text-[22px]">{profile.fullName || 'Admin Profile'}</h1>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[9px] font-semibold text-[#047857]">Lead Trail Administrator</span>
                    <span className="inline-flex items-center gap-1 text-[9px] text-[#829187]"><Icon name="pin" className="size-3" />Trail Operations HQ</span>
                  </div>
                </div>
              </div>
              <button type="submit" form="profile-details" className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 self-start rounded-lg bg-[#059669] px-4 text-[10px] font-semibold text-white shadow-sm transition-colors hover:bg-[#047857] md:self-auto"><Icon name="check" className="size-3.5" />Save Profile</button>
            </div>
          </section>

          {notice && <p role="status" className="mt-4 rounded-lg border border-[#d8eee0] bg-white px-4 py-2.5 text-[10px] leading-4 text-[#39754e]">{notice}</p>}

          <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-5">
              <section className="rounded-xl border border-[#e8efea] bg-white p-4 sm:p-5" aria-labelledby="personal-title">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div><h2 id="personal-title" className="text-[13px] font-semibold text-[#2b4034]">Personal &amp; Ranger Details</h2><p className="mt-1 text-[10px] text-[#96a39a]">Contact and station assignment information</p></div>
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#ECFDF5] text-[#059669]"><Icon name="users" /></span>
                </div>
                <form id="profile-details" onSubmit={saveProfile} className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                  <ProfileField label="Full Name" value={profile.fullName} onChange={(value) => update('fullName', value)} />
                  <ProfileField label="Work Email" type="email" value={profile.workEmail} onChange={(value) => update('workEmail', value)} />
                  <ProfileField label="Admin / Staff ID" value={profile.staffId} readOnly />
                  <ProfileField label="Dispatch Contact Number" type="tel" value={profile.dispatchContact} onChange={(value) => update('dispatchContact', value)} />
                  <label className="block"><span className="mb-1.5 block text-[10px] font-medium text-[#718078]">Assigned Trail Sector</span><span className="relative block"><select value={profile.trailSector} onChange={(event) => update('trailSector', event.target.value)} className="h-10 w-full appearance-none rounded-lg border border-[#e3ebe5] bg-white px-3 pr-9 text-[11px] text-[#31483b] outline-none focus:border-[#10B981]"><option>Mt. Megatong</option><option>North District</option><option>South Ridge</option><option>Central Highlands</option></select><Icon name="chevron" className="pointer-events-none absolute right-3 top-3 size-3.5 text-[#8b9b91]" /></span></label>
                  <label className="block"><span className="mb-1.5 block text-[10px] font-medium text-[#718078]">Duty Shift</span><span className="relative block"><select value={profile.dutyShift} onChange={(event) => update('dutyShift', event.target.value)} className="h-10 w-full appearance-none rounded-lg border border-[#e3ebe5] bg-white px-3 pr-9 text-[11px] text-[#31483b] outline-none focus:border-[#10B981]"><option>6:00 AM – 2:00 PM</option><option>2:00 PM – 10:00 PM</option><option>10:00 PM – 6:00 AM</option></select><Icon name="chevron" className="pointer-events-none absolute right-3 top-3 size-3.5 text-[#8b9b91]" /></span></label>
                </form>
                <p className="mt-4 rounded-lg bg-[#F4F9F6] px-3 py-2 text-[9px] leading-4 text-[#829187]">Profile changes are demo-only and remain in this session; no account service is connected.</p>
              </section>

              <section className="rounded-xl border border-[#e8efea] bg-white p-4 sm:p-5" aria-labelledby="activity-title">
                <div className="mb-4 flex items-start justify-between gap-2"><div><h2 id="activity-title" className="text-[13px] font-semibold text-[#2b4034]">My Recent Activity Log</h2><p className="mt-1 text-[10px] text-[#96a39a]">A short history of your trail operations</p></div><span className="rounded-full bg-[#f3f7f4] px-2.5 py-1 text-[8px] font-medium text-[#839188]">Last 24 hours</span></div>
                <div className="divide-y divide-[#f0f3f1]">
                  {activityItems.map((item) => <div key={item.title} className="flex items-center gap-3 py-3 first:pt-1 last:pb-1">
                    <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${item.tone}`}><Icon name={item.icon} className="size-4" /></span>
                    <div className="min-w-0 flex-1"><p className="text-[10px] font-medium text-[#405247]">{item.title}</p><p className="mt-1 flex items-center gap-1 text-[9px] text-[#9aa69e]"><Icon name="clock" className="size-3" />{item.time}</p></div>
                    <Icon name="arrow" className="size-3.5 shrink-0 text-[#b0bbb3]" />
                  </div>)}
                </div>
              </section>
            </div>

            <aside className="space-y-5">
              <section className="rounded-xl border border-[#e8efea] bg-white p-4 sm:p-5" aria-labelledby="summary-title">
                <div className="flex items-start justify-between gap-2"><div><h2 id="summary-title" className="text-[13px] font-semibold text-[#2b4034]">Operations Summary</h2><p className="mt-1 text-[10px] text-[#96a39a]">Your contribution at a glance</p></div><span className="grid size-8 place-items-center rounded-lg bg-[#ECFDF5] text-[#059669]"><Icon name="mountain" /></span></div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[{ label: 'Permits Approved', value: '312', icon: 'permit' as const }, { label: 'Incidents Resolved', value: '28', icon: 'shield' as const }, { label: 'Safe Check-Outs', value: '1,480', icon: 'check' as const }, { label: 'Avg. Response', value: '4m 12s', icon: 'clock' as const }].map((stat) => <div key={stat.label} className="rounded-lg border border-[#e7f2e9] bg-[#F4FAF5] p-3"><span className="grid size-7 place-items-center rounded-lg bg-white text-[#43855a]"><Icon name={stat.icon} className="size-3.5" /></span><p className="mt-3 text-[17px] font-bold leading-none tracking-[-0.03em] text-[#2b4935]">{stat.value}</p><p className="mt-1.5 text-[9px] leading-4 text-[#819087]">{stat.label}</p></div>)}
                </div>
                <p className="mt-3 text-[8px] text-[#a0aca4]">Illustrative activity totals</p>
              </section>

              <section className="rounded-xl border border-[#e8efea] bg-white p-4 sm:p-5" aria-labelledby="security-title">
                <div><h2 id="security-title" className="text-[13px] font-semibold text-[#2b4034]">Security &amp; Login Sessions</h2><p className="mt-1 text-[10px] text-[#96a39a]">Account protection and signed-in devices</p></div>
                <div className="mt-4 flex items-center gap-3 rounded-lg border border-[#e7f2e9] bg-[#F5FBF6] p-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#ECFDF5] text-[#059669]"><Icon name="shield" /></span>
                  <div className="min-w-0 flex-1"><p className="text-[10px] font-semibold text-[#405247]">Two-Factor Authentication</p><p className="mt-1 text-[9px] text-[#13844f]">Enabled</p></div>
                  <Icon name="check" className="size-4 text-[#10B981]" />
                </div>
                <button type="button" onClick={() => setNotice('Password updates are unavailable until account security is connected.')} className="mt-3 h-9 w-full rounded-lg border border-[#dce8df] bg-white text-[10px] font-semibold text-[#53695b] transition-colors hover:border-[#9fd9b2] hover:bg-[#f7fbf8]">Change Password</button>
                <div className="mt-4 border-t border-[#edf1ee] pt-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#8b9b91]">Active session</p>
                  <div className="mt-3 flex items-start gap-2.5">
                    <span className="relative mt-1 grid size-2 place-items-center"><i className="absolute size-2 animate-ping rounded-full bg-[#10B981]/40" /><i className="relative size-1.5 rounded-full bg-[#10B981]" /></span>
                    <div className="min-w-0 flex-1"><p className="text-[10px] font-medium text-[#465b4d]">Chrome on Windows</p><p className="mt-1 text-[9px] leading-4 text-[#96a39a]">Current browser · Davao Region</p></div>
                    <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[8px] font-semibold text-[#047857]">This device</span>
                  </div>
                  <p className="mt-3 pl-4 text-[8px] text-[#a0aca4]">Example session information</p>
                </div>
              </section>
            </aside>
          </div>
          <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6eee8] pt-4 text-[10px] text-[#99a79e]"><span>© 2025 LANDAS Admin</span><span>Profile details are local demo values</span></footer>
        </main>
      </div>
    </div>
  )
}