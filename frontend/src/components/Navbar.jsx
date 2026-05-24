import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import Button from './ui/Button'

export default function Navbar({ title, right }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-base-900/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="h-9 w-9 rounded-2xl bg-accent-gradient shadow-accent grid place-items-center">
              <span className="text-white font-bold text-sm">N</span>
            </div>
          </Link>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-white">{title || 'Notiq'}</div>
            <div className="truncate text-xs text-white/45">{user?.name || ''}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {right}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              logout()
              navigate('/login')
            }}
          >
            Sign out
          </Button>
        </div>
      </div>
    </header>
  )
}
