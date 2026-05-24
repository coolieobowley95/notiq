import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { cn } from '../lib/cn'
import Button from './ui/Button'

const NavItem = ({ to, icon, label }) => {
  const { pathname } = useLocation()
  const active = pathname === to

  return (
    <Link
      to={to}
      className={cn(
        'flex items-center gap-2 rounded-2xl px-3 py-2 text-sm transition',
        active ? 'bg-white/8 text-white ring-1 ring-white/10' : 'text-white/70 hover:bg-white/6 hover:text-white'
      )}
    >
      <span className="text-white/70">{icon}</span>
      <span>{label}</span>
    </Link>
  )
}

export default function AppShell({ title, right, children }) {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen app-bg">
      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-5 sm:px-6">
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-5 space-y-4">
            <div className="glass-card p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-accent-gradient shadow-accent grid place-items-center">
                  <span className="text-white font-bold">N</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white leading-tight">Notiq</div>
                  <div className="text-xs text-white/50 leading-tight">AI notes + flashcards</div>
                </div>
              </div>

              <div className="mt-4 space-y-1">
                <NavItem to="/" icon="⌂" label="Dashboard" />
                <NavItem to="/notes/new" icon="＋" label="New note" />
              </div>
            </div>

            <div className="glass-card p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-9 w-9 shrink-0 rounded-2xl bg-white/8 ring-1 ring-white/10 grid place-items-center">
                    <span className="text-sm font-semibold text-white">
                      {user?.name?.[0]?.toUpperCase() || 'U'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-white">{user?.name || 'User'}</div>
                    <div className="truncate text-xs text-white/45">{user?.email || ''}</div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={logout} className="px-2.5">
                  Sign out
                </Button>
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 -mx-4 mb-5 px-4 py-3 sm:-mx-6 sm:px-6">
            <div className="glass-surface rounded-3xl px-4 py-3 shadow-glass">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="lg:hidden h-9 w-9 rounded-2xl bg-accent-gradient shadow-accent grid place-items-center">
                    <span className="text-white font-bold text-sm">N</span>
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-white">{title}</div>
                    <div className="truncate text-xs text-white/50 lg:hidden">{user?.name || 'Notiq'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">{right}</div>
              </div>
            </div>
          </header>

          <main>{children}</main>
        </div>
      </div>
    </div>
  )
}
