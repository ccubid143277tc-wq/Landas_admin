import { useState } from 'react'
import Sidebar from './Sidebar.tsx'

type Settings = {
  capacity: string
  overdueMinutes: string
  ratio: string
  autoFlag: boolean
  windThreshold: string
  rainThreshold: string
  rangerSms: boolean
  closureBanner: boolean
  dailySummary: boolean
  twoFactor: boolean
  email: string
}

type IconName = 'grid' | 'hikers' | 'alert' | 'mountain' | 'settings' | 'help' | 'check' | 'shield' | 'cloud' | 'map' | 'key' | 'mail' | 'clock' | 'wind' | 'rain' | 'chevron' | 'menu'

const iconPaths: Record<IconName, string[]> = {
  grid: ['M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7z'],
  hikers: ['M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M10 11a4 4 0 100-8 4 4 0 000 8z', 'M20 21v-2a4 4 0 00-3-3.87', 'M16 3.13a4 4 0 010 7.75'],
  alert: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'M12 8v4', 'M12 16h.01'],
  mountain: ['M3 19l7-12 4 7 2-3 5 8H3z', 'M14 15l2 2 4-4'],
  settings: ['M12 8a4 4 0 100 8 4 4 0 000-8z', 'M19.4 15a1.7 1.7 0 00.34 1.88l.06.06-1.6 2.77-.08-.02a1.7 1.7 0 00-1.78.61l-.05.07h-3.2l-.04-.08a1.7 1.7 0 00-1.66-.98h-.1l-1.6-2.77.06-.06A1.7 1.7 0 008.1 15l-.09-.03v-3.2l.09-.03a1.7 1.7 0 00.34-1.88l-.06-.06 1.6-2.77.08.02a1.7 1.7 0 001.78-.61l.05-.07h3.2l.04.08a1.7 1.7 0 001.66.98h.1l1.6 2.77-.06.06a1.7 1.7 0 00-.34 1.88l.09.03v3.2z'],
  help: ['M9.1 9a3 3 0 015.8 1c0 2-3 3-3 3', 'M12 17h.01', 'M22 12a10 10 0 11-20 0 10 10 0 0120 0z'],
  check: ['M20 6L9 17l-5-5'],
  shield: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'M9 12l2 2 4-4'],
  cloud: ['M20 16.2A4.5 4.5 0 0018 7.5h-1.1A7 7 0 104 17h13'],
  map: ['M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z', 'M9 3v15', 'M15 6v15'],
  key: ['M21 2l-2 2', 'M7.5 14.5a5 5 0 117.07-7.07L22 14.86 18.86 18l-2-2-2 2-2-2-2 2-3.36-3.36a5 5 0 01.36-.14z'],
  mail: ['M4 4h16v16H4z', 'M22 6l-10 7L2 6'],
  clock: ['M12 8v4l3 2', 'M22 12a10 10 0 11-20 0 10 10 0 0120 0z'],
  wind: ['M3 8h12a3 3 0 100-3', 'M2 12h17a3 3 0 110 3', 'M4 16h5'],
  rain: ['M20 16.2A4.5 4.5 0 0018 7.5h-1.1A7 7 0 104 17h13', 'M8 19v2', 'M12 19v2', 'M16 19v2'],
  chevron: ['M6 9l6 6 6-6'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
}

const defaults: Settings = {
  capacity: '200',
  overdueMinutes: '30',
  ratio: '1 : 8',
  autoFlag: true,
  windThreshold: '35',
  rainThreshold: '70',
  rangerSms: true,
  closureBanner: true,
  dailySummary: false,
  twoFactor: true,
  email: 'jordan.davis@landas.ph',
}

function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name].map((path) => <path key={path} d={path} />)}</svg>
}

function Toggle({ checked, onChange, label, description }: { checked: boolean; onChange: () => void; label: string; description?: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-[#405247]">{label}</p>
        {description && <p className="mt-1 text-[9px] leading-4 text-[#91a097]">{description}</p>}
      </div>
      <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange} className={`relative h-[22px] w-[39px] shrink-0 rounded-full transition-colors ${checked ? 'bg-[#10B981]' : 'bg-[#cbd5ce]'}`}>
        <span className={`absolute top-[3px] size-4 rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-[20px]' : 'translate-x-[3px]'}`} />
      </button>
    </div>
  )
}

function Field({ label, value, onChange, suffix, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; suffix?: string; type?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-medium text-[#718078]">{label}</span>
      <span className="flex h-10 items-center rounded-lg border border-[#e3ebe5] bg-white px-3 transition-colors focus-within:border-[#10B981]">
        <input type={type} value={value} onChange={(event) => onChange(event.target.value)} className="min-w-0 flex-1 border-0 bg-transparent text-[12px] font-medium text-[#31483b] outline-none" />
        {suffix && <span className="ml-2 shrink-0 text-[10px] text-[#9aa69e]">{suffix}</span>}
      </span>
    </label>
  )
}

const tabs = [
  { label: 'Trail & Safety Rules', icon: 'mountain' as const, target: 'trail-rules' },
  { label: 'Weather & Alerts', icon: 'cloud' as const, target: 'weather-alerts' },
  { label: 'Admin Security', icon: 'shield' as const, target: 'admin-profile' },
  { label: 'Map & API Keys', icon: 'key' as const, target: 'connected-services' },
]

export default function SettingsPage() {
  const [settings, setSettings] = useState(defaults)
  const [activeTab, setActiveTab] = useState(tabs[0].label)
  const [savedMessage, setSavedMessage] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((current) => ({ ...current, [key]: value }))
    setSavedMessage('')
  }

  const toggle = (key: 'autoFlag' | 'rangerSms' | 'closureBanner' | 'dailySummary' | 'twoFactor') => {
    update(key, !settings[key])
  }

  const selectTab = (tab: typeof tabs[number]) => {
    setActiveTab(tab.label)
    document.getElementById(tab.target)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="min-h-screen bg-[#F4F9F6] text-[#19332a] md:flex">
      <Sidebar
        activeNav="Settings"
        collapsed={collapsed}
        mobileOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onSelect={(label) => {
          if (label === 'Overview') window.location.assign('/dashboard')
          else if (label === 'Active hikers') window.location.assign('/active-hikers')
          else if (label === 'Profile') window.location.assign('/profile')
          else setMobileNavOpen(false)
        }}
      />

      <div className="min-h-screen min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between gap-3 border-b border-[#e9efeb] bg-white/95 px-4 backdrop-blur md:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" className="grid size-9 shrink-0 place-items-center rounded-lg text-[#66776d] hover:bg-[#f4f8f5] hover:text-[#059669]" aria-label="Toggle navigation" onClick={() => {
              if (window.matchMedia('(min-width: 768px)').matches) setCollapsed((value) => !value)
              else setMobileNavOpen(true)
            }}><Icon name="menu" className="size-5" /></button>
            <div className="min-w-0">
            <h1 className="text-[17px] font-bold text-[#263b30]">System &amp; Trail Settings</h1>
            <p className="mt-1 text-[10px] text-[#91a097] sm:text-[11px]">Configure trail safety thresholds, weather advisories, and admin security</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => { setSettings(defaults); setSavedMessage('Unsaved changes discarded.') }} className="h-9 rounded-lg border border-[#dfe8e1] bg-white px-3 text-[10px] font-semibold text-[#66776d] transition-colors hover:bg-[#f8faf8] sm:px-4 sm:text-[11px]">Discard</button>
            <button type="button" onClick={() => setSavedMessage('Saved for this session only — settings are not connected to a server.')} className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#059669] px-3 text-[10px] font-semibold text-white shadow-sm transition-colors hover:bg-[#047857] sm:px-4 sm:text-[11px]"><Icon name="check" className="size-3.5" />Save Changes</button>
          </div>
        </header>

        <main className="mx-auto max-w-[1440px] px-4 py-5 md:px-7 md:py-7">
          {savedMessage && <p role="status" className="mb-4 rounded-lg border border-[#d8eee0] bg-white px-4 py-2.5 text-[10px] text-[#39754e]">{savedMessage}</p>}
          <nav className="mb-5 flex gap-1 overflow-x-auto rounded-xl border border-[#e7eee8] bg-white p-1.5" aria-label="Settings categories">
            {tabs.map((tab) => <button key={tab.label} type="button" onClick={() => selectTab(tab)} aria-current={activeTab === tab.label ? 'page' : undefined} className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-[10px] font-semibold transition-colors sm:px-4 sm:text-[11px] ${activeTab === tab.label ? 'bg-[#059669] text-white shadow-sm' : 'text-[#718078] hover:bg-[#f3f8f4] hover:text-[#365644]'}`}><Icon name={tab.icon} className="size-4" />{tab.label}</button>)}
          </nav>

          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-5">
              <section id="trail-rules" className="scroll-mt-24 rounded-xl border border-[#e8efea] bg-white p-4 sm:p-5" aria-labelledby="trail-rules-title">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div><h2 id="trail-rules-title" className="text-[13px] font-semibold text-[#2b4034]">Trail Operations &amp; Safety Thresholds</h2><p className="mt-1 text-[10px] text-[#96a39a]">Set safe operating limits for active trail check-ins.</p></div>
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#ECFDF5] text-[#059669]"><Icon name="mountain" /></span>
                </div>
                <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                  <Field label="Daily Hiker Capacity Limit" type="number" value={settings.capacity} onChange={(value) => update('capacity', value)} suffix="hikers / day" />
                  <Field label="Overdue Check-Out Alert Timer" type="number" value={settings.overdueMinutes} onChange={(value) => update('overdueMinutes', value)} suffix="mins past ETA" />
                  <Field label="Guide-to-Hiker Ratio" value={settings.ratio} onChange={(value) => update('ratio', value)} />
                  <div className="flex items-end rounded-lg border border-[#edf2ee] bg-[#fbfdfb] px-3 py-2.5"><Toggle checked={settings.autoFlag} onChange={() => toggle('autoFlag')} label="Automatically flag overdue hikers on Live Map" /></div>
                </div>
              </section>

              <section id="weather-alerts" className="scroll-mt-24 rounded-xl border border-[#e8efea] bg-white p-4 sm:p-5" aria-labelledby="weather-alerts-title">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div><h2 id="weather-alerts-title" className="text-[13px] font-semibold text-[#2b4034]">Weather Advisory &amp; Emergency Triggers</h2><p className="mt-1 text-[10px] text-[#96a39a]">Choose when weather conditions prompt a safety response.</p></div>
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#F0F9F7] text-[#0F766E]"><Icon name="cloud" /></span>
                </div>
                <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                  <Field label="Wind Speed Warning Threshold" type="number" value={settings.windThreshold} onChange={(value) => update('windThreshold', value)} suffix="km/h" />
                  <Field label="Rain Probability Alert" type="number" value={settings.rainThreshold} onChange={(value) => update('rainThreshold', value)} suffix="%" />
                </div>
                <div className="mt-5 divide-y divide-[#edf1ee] border-t border-[#edf1ee]">
                  <div className="py-3.5"><Toggle checked={settings.rangerSms} onChange={() => toggle('rangerSms')} label="Instant Ranger SMS Alerts" description="Notify on-duty rangers when a threshold is reached." /></div>
                  <div className="py-3.5"><Toggle checked={settings.closureBanner} onChange={() => toggle('closureBanner')} label="Public Trail Closure Banner" description="Show a safety notice on the public trail status page." /></div>
                  <div className="py-3.5 pb-0"><Toggle checked={settings.dailySummary} onChange={() => toggle('dailySummary')} label="Daily Summary Report" description="Email a daily digest of trail activity and advisories." /></div>
                </div>
              </section>
            </div>

            <aside className="space-y-5">
              <section id="admin-profile" className="scroll-mt-24 rounded-xl border border-[#e8efea] bg-white p-4 sm:p-5" aria-labelledby="profile-title">
                <div className="flex items-start justify-between gap-2"><div><h2 id="profile-title" className="text-[13px] font-semibold text-[#2b4034]">Admin Profile &amp; 2FA</h2><p className="mt-1 text-[10px] text-[#96a39a]">Account access and security</p></div><span className="grid size-8 place-items-center rounded-lg bg-[#ECFDF5] text-[#059669]"><Icon name="shield" /></span></div>
                <div className="mt-4 flex items-center gap-3 rounded-lg bg-[#f8fbf8] p-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#dff4e7] text-[11px] font-bold text-[#267749]">JD</span>
                  <div className="min-w-0"><p className="truncate text-[11px] font-semibold text-[#304339]">Jordan Davis</p><span className="mt-1 inline-flex rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[8px] font-semibold text-[#047857]">Lead Ranger Admin</span></div>
                </div>
                <label className="mt-4 block"><span className="mb-1.5 block text-[10px] font-medium text-[#718078]">Email address</span><span className="flex h-9 items-center gap-2 rounded-lg border border-[#e3ebe5] px-2.5 text-[#8b9b91]"><Icon name="mail" className="size-3.5" /><input type="email" value={settings.email} onChange={(event) => update('email', event.target.value)} className="min-w-0 flex-1 border-0 bg-transparent text-[10px] text-[#31483b] outline-none" /></span></label>
                <div className="mt-4 border-t border-[#edf1ee] pt-4"><Toggle checked={settings.twoFactor} onChange={() => toggle('twoFactor')} label="Two-Factor Authentication (2FA)" description="Require a second verification step at sign-in." /></div>
              </section>

              <section id="connected-services" className="scroll-mt-24 rounded-xl border border-[#e8efea] bg-white p-4 sm:p-5" aria-labelledby="services-title">
                <div className="flex items-start justify-between gap-2"><div><h2 id="services-title" className="text-[13px] font-semibold text-[#2b4034]">Connected Services</h2><p className="mt-1 text-[10px] text-[#96a39a]">Example service status</p></div><Icon name="key" className="size-4 text-[#94a198]" /></div>
                <div className="mt-3 divide-y divide-[#f0f3f1]">
                  {[{ icon: 'map' as const, name: 'Mapbox Custom Base Style', state: 'Connected' }, { icon: 'cloud' as const, name: 'Mountain Weather Feed', state: 'Live' }, { icon: 'alert' as const, name: 'Emergency SMS Gateway', state: 'Active' }].map((service) => (
                    <div key={service.name} className="flex items-center gap-2.5 py-3 first:pt-1 last:pb-1">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#f4f8f5] text-[#6c8373]"><Icon name={service.icon} className="size-4" /></span>
                      <div className="min-w-0 flex-1"><p className="text-[10px] font-medium leading-4 text-[#485c4e]">{service.name}</p><p className="mt-0.5 flex items-center gap-1.5 text-[9px] text-[#13844f]"><i className="size-1.5 animate-pulse rounded-full bg-[#10B981]" />{service.state}</p></div>
                      <Icon name="chevron" className="size-3 -rotate-90 text-[#a2ada5]" />
                    </div>
                  ))}
                </div>
                <p className="mt-3 rounded-lg bg-[#F4F9F6] px-3 py-2 text-[9px] leading-4 text-[#829187]">Connection indicators are illustrative and are not linked to live service checks.</p>
              </section>
            </aside>
          </div>
          <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6eee8] pt-4 text-[10px] text-[#99a79e]"><span>© 2025 LANDAS Admin</span><span>Settings changes are local demo values</span></footer>
        </main>
      </div>
    </div>
  )
}