import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Dashboard from './Dashboard.tsx'
import ActiveHiker from './ActiveHiker.tsx'
import SettingsPage from './settings_page.tsx'
import ProfilePage from './profile_page.tsx'
import LoginPage from './LoginPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {window.location.pathname === '/dashboard'
      ? <Dashboard />
      : window.location.pathname === '/active-hikers'
        ? <ActiveHiker />
        : window.location.pathname === '/settings'
          ? <SettingsPage />
          : window.location.pathname === '/profile'
            ? <ProfilePage />
            : <LoginPage />}
  </StrictMode>,
)
