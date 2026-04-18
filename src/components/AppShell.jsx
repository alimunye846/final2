import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/lib/AuthContext'

const tabs = [
  { to: '/home', label: 'Talk', icon: '💬' },
  { to: '/numbers', label: 'Numbers', icon: '🔢' },
  { to: '/activities', label: 'Games', icon: '🎮' },
  { to: '/photos', label: 'Photos', icon: '📷' },
  { to: '/karaoke', label: 'Karaoke', icon: '🎤' },
  { to: '/youtube', label: 'Videos', icon: '📺' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
  { to: '/profile', label: 'Account', icon: '👤' },
  { to: '/about', label: 'About', icon: 'ℹ️' },
]

export default function AppShell({ title, subtitle, children, rightSlot }) {
  const location = useLocation()
  const { settings } = useAuth()

  return (
    <div className="min-h-screen bg-background text-foreground p-4">
      <div className="max-w-6xl mx-auto">
        <header className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b-2 border-border/40 rounded-2xl px-3 pt-2 pb-0 mb-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-1 overflow-x-auto">
              {tabs.map((tab) => {
                const active = location.pathname === tab.to
                return (
                  <Link
                    key={tab.to}
                    to={tab.to}
                    className={[
                      'flex-shrink-0 flex flex-col items-center px-3 pb-2 pt-1 gap-0.5 border-b-2 transition-all',
                      active ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'
                    ].join(' ')}
                  >
                    <span>{tab.icon}</span>
                    <span className="text-[10px] font-extrabold">{tab.label}</span>
                  </Link>
                )
              })}
            </div>
            <div className="mb-2 flex items-center gap-2">
              <span className="pill">{settings.darkMode ? 'Dark' : 'Light'}</span>
              {rightSlot ?? <div className="pill">SpeakBud</div>}
            </div>
          </div>
        </header>

        <section className="px-1 sm:px-0 mb-4">
          <h1 className="text-3xl font-black">{title}</h1>
          {subtitle ? <p className="text-muted-foreground font-bold mt-1">{subtitle}</p> : null}
        </section>

        {children}
      </div>
    </div>
  )
}
