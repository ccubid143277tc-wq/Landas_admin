import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Dashboard from './Dashboard.tsx'
import ActiveHiker from './ActiveHiker.tsx'
import SettingsPage from './settings_page.tsx'
import ProfilePage from './profile_page.tsx'
import LoginPage from './LoginPage.tsx'
import IncidentReports from './IncidentReports.tsx'
import TeamMembers from './TeamMembers.tsx'
import Projects from './Projects.tsx'
import TrailManagement from './TrailManagement.tsx'

const path = window.location.pathname

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {path === '/dashboard'
      ? <Dashboard />
      : path === '/active-hikers'
        ? <ActiveHiker />
        : path === '/incident-reports'
          ? <IncidentReports />
          : path === '/team-members'
            ? <TeamMembers />
            : path === '/projects'
              ? <Projects />
               : path === '/trail-management'
              ? <TrailManagement />
            : path === '/settings'
              ? <SettingsPage />
              : path === '/profile'
                ? <ProfilePage />
              : <LoginPage />}
  </StrictMode>,
)