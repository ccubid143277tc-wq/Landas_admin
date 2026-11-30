type SidebarIcon = 'grid' | 'chart' | 'users' | 'folder' | 'settings' | 'help' | 'logout' | 'mountain' | 'alert' | 'compass'
type SidebarVariant = 'default' | 'monitoring'

type SidebarProps = {
  activeNav: string
  collapsed: boolean
  mobileOpen: boolean
  onClose: () => void
  onSelect: (label: string) => void
  variant?: SidebarVariant
}

// Route of the login page. Change this if your login page uses a different path.
const LOGIN_PATH = '/login'

// Sidebar label -> page URL. Add new pages here.
const ROUTES: Record<string, string> = {
  'Command Monitor': '/dashboard',
  Overview: '/dashboard',
  'Active Hikers': '/active-hikers',
  'Active hikers': '/active-hikers',
  'Incident Reports': '/incident-reports',
  'Team Members': '/team-members',
  'Team members': '/team-members',
  Projects: '/projects',
  Profile: '/profile',
  Settings: '/settings',
}

const iconPaths: Record<SidebarIcon, string[]> = {
  grid: ['M3.5 3.5h7v7h-7zM13.5 3.5h7v7h-7zM3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7z'],
  chart: ['M3 3v18h18', 'M7 14l4-4 4 3 6-7'],
  users: ['M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2', 'M10 11a4 4 0 100-8 4 4 0 000 8z', 'M20 21v-2a4 4 0 00-3-3.87', 'M16 3.13a4 4 0 010 7.75'],
  folder: ['M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z'],
  settings: ['M12 8a4 4 0 100 8 4 4 0 000-8z', 'M19.4 15a1.7 1.7 0 00.34 1.88l.06.06-1.6 2.77-.08-.02a1.7 1.7 0 00-1.78.61l-.05.07h-3.2l-.04-.08a1.7 1.7 0 00-1.66-.98h-.1l-1.6-2.77.06-.06A1.7 1.7 0 008.1 15l-.09-.03v-3.2l.09-.03a1.7 1.7 0 00.34-1.88l-.06-.06 1.6-2.77.08.02a1.7 1.7 0 001.78-.61l.05-.07h3.2l.04.08a1.7 1.7 0 001.66.98h.1l1.6 2.77-.06.06a1.7 1.7 0 00-.34 1.88l.09.03v3.2z'],
  help: ['M9.1 9a3 3 0 015.8 1c0 2-3 3-3 3', 'M12 17h.01', 'M22 12a10 10 0 11-20 0 10 10 0 0120 0z'],
  logout: ['M10 17l5-5-5-5', 'M15 12H3', 'M12 3h7a2 2 0 012 2v14a2 2 0 01-2 2h-7'],
  mountain: ['M3 19l7-12 4 7 2-3 5 8H3z', 'M14 15l2 2 4-4'],
  alert: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'M12 8v4', 'M12 16h.01'],
  compass: ['M12 22a10 10 0 110-20 10 10 0 010 20z', 'M16.2 7.8l-2.8 6.4-5.6 2 2-5.6z'],
}

function Icon({ name, className = 'size-4' }: { name: SidebarIcon; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name].map((path) => <path key={path} d={path} />)}</svg>
}

const navGroups = [
  { label: 'WORKSPACE', items: [{ label: 'Overview', icon: 'grid' as const }, { label: 'Active hikers', icon: 'chart' as const, count: '142' }, { label: 'Team members', icon: 'users' as const, count: '8' }, { label: 'Projects', icon: 'folder' as const }] },
  { label: 'PREFERENCES', items: [{ label: 'Profile', icon: 'users' as const }, { label: 'Settings', icon: 'settings' as const }, { label: 'Help center', icon: 'help' as const }] },
]

const monitoringNavGroups = [
  { label: 'MONITORING', items: [{ label: 'Command Monitor', icon: 'compass' as const }, { label: 'Active Hikers', icon: 'chart' as const, count: '142' }, { label: 'Incident Reports', icon: 'alert' as const }, { label: 'Trails & Routes', icon: 'mountain' as const }] },
  { label: 'PREFERENCES', items: [{ label: 'Settings', icon: 'settings' as const }] },
]

export default function Sidebar({ activeNav, collapsed, mobileOpen, onClose, onSelect, variant = 'default' }: SidebarProps) {
  const groups = variant === 'monitoring' ? monitoringNavGroups : navGroups

  const handleNavClick = (label: string) => {
    const path = ROUTES[label]
    // Go to the page if it's a different one; otherwise let the page handle it
    if (path && path !== window.location.pathname) {
      window.location.assign(path)
      return
    }
    onSelect(label)
  }

  const handleSignOut = () => {
    // When you have a backend, clear the session/token here first (e.g. call /api/logout).
    window.location.assign(LOGIN_PATH)
  }

  return (
    <>
      {mobileOpen && <button className="fixed inset-0 z-30 bg-slate-950/25 md:hidden" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-[#e8efea] bg-white px-4 py-5 transition-all duration-200 md:static md:min-h-screen md:shrink-0 md:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} ${collapsed ? 'w-[248px] md:w-[76px] md:px-3' : variant === 'monitoring' ? 'w-[220px]' : 'w-[248px]'}`}>
        <a href="/dashboard" className={`mb-9 flex h-10 items-center gap-3 px-2 no-underline ${collapsed ? 'md:justify-center md:px-0' : ''}`} aria-label="LANDAS home">
          <img className="h-9 w-10 shrink-0 object-contain" src="/LANDAS%20LOGO.png" alt="" />
          <span className={`text-[19px] font-extrabold tracking-[0.04em] ${collapsed ? 'md:hidden' : ''}`}><span className="text-[#10B981]">LAN</span><span className="text-[#19332a]">DAS</span></span>
        </a>
        <nav className="flex-1 space-y-7 overflow-y-auto" aria-label="Main navigation">
          {groups.map((group) => (
            <div key={group.label}>
              <p className={`mb-2 px-3 text-[10px] font-bold tracking-[0.13em] text-[#a2b1a7] ${collapsed ? 'md:hidden' : ''}`}>{group.label}</p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const selected = activeNav === item.label
                  return (
                    <button
                      key={item.label}
                      type="button"
                      title={collapsed ? item.label : undefined}
                      aria-current={selected ? 'page' : undefined}
                      onClick={() => handleNavClick(item.label)}
                      className={`flex h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-[13px] font-medium transition-colors ${selected ? 'bg-[#ECFDF5] text-[#059669]' : 'text-[#718078] hover:bg-[#f5f8f6] hover:text-[#31483b]'} ${collapsed ? 'md:justify-center md:px-0' : ''}`}
                    >
                      <Icon name={item.icon} className="size-[18px] shrink-0" />
                      <span className={collapsed ? 'md:hidden' : ''}>{item.label}</span>
                      {'count' in item && item.count && !collapsed && <span className="ml-auto rounded-full bg-[#f0f4f1] px-2 py-0.5 text-[10px] text-[#75827a]">{item.count}</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className={`mt-5 rounded-xl bg-[#ECFDF5] p-4 ${collapsed ? 'md:hidden' : ''}`}>
          <div className="mb-3 grid size-8 place-items-center rounded-lg bg-white text-[#059669] shadow-sm"><Icon name="help" className="size-4" /></div>
          <p className="text-[13px] font-semibold text-[#214434]">Need a hand?</p>
          <p className="mt-1 text-[11px] leading-[1.55] text-[#668273]">Our support team is here to help you get more done.</p>
          <button type="button" className="mt-3 h-9 w-full rounded-lg bg-[#059669] text-xs font-semibold text-white transition-colors hover:bg-[#047857]">Contact support</button>
        </div>
        <div className={`mt-4 flex items-center gap-3 border-t border-[#edf1ee] px-2 pt-4 ${collapsed ? 'md:justify-center md:px-0' : ''}`}>
          <p className={`min-w-0 flex-1 truncate text-xs font-semibold text-[#31443a] ${collapsed ? 'md:hidden' : ''}`}>Administrator</p>
          <button
            type="button"
            title="Sign out"
            aria-label="Sign out"
            onClick={handleSignOut}
            className="grid size-8 shrink-0 place-items-center rounded-lg text-[#9aa69e] transition-colors hover:bg-[#f5f8f6] hover:text-[#536259]"
          >
            <Icon name="logout" className="size-4" />
          </button>
        </div>
      </aside>
    </>
  )
}