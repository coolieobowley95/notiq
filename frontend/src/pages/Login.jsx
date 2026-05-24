import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import api from '../services/api'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/auth/login', form)
      login(res.data.token, res.data.user)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen app-bg">
      <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 lg:grid-cols-2">
        <div className="relative hidden overflow-hidden lg:block">
          <div className="absolute inset-0 bg-app-radial opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base-900/70" />
          <div className="relative flex h-full flex-col justify-between p-10">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-accent-gradient shadow-accent grid place-items-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div>
                <div className="text-white text-lg font-semibold leading-tight">Notiq</div>
                <div className="text-white/50 text-sm leading-tight">Notes that study with you</div>
              </div>
            </div>

            <div className="max-w-md">
              <h1 className="text-4xl font-semibold text-white leading-tight">
                A premium workspace for <span className="text-violet-200">AI notes</span> and flashcards.
              </h1>
              <p className="mt-4 text-white/55">
                Capture ideas, summarise instantly, and generate study cards in one distraction-free experience.
              </p>

              <div className="mt-8 grid gap-3">
                {[
                  { title: 'Summaries in seconds', desc: 'Turn messy text into clean takeaways.' },
                  { title: 'Flashcards on demand', desc: 'Practice smarter with auto Q&A.' },
                  { title: 'Focused editor', desc: 'A calm place to write and refine.' },
                ].map((f) => (
                  <div key={f.title} className="glass-card p-4">
                    <div className="text-sm font-semibold text-white">{f.title}</div>
                    <div className="mt-1 text-sm text-white/55">{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xs text-white/35">© {new Date().getFullYear()} Notiq</div>
          </div>
        </div>

        <div className="flex items-center justify-center px-4 py-10 sm:px-6">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center justify-center gap-3 lg:hidden">
              <div className="h-10 w-10 rounded-2xl bg-accent-gradient shadow-accent grid place-items-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div className="text-white text-lg font-semibold">Notiq</div>
            </div>

            <Card className="p-7 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-white">Welcome back</h2>
                  <p className="mt-1 text-sm text-white/55">Sign in to continue.</p>
                </div>
                <span className="hidden sm:inline-flex rounded-full bg-white/5 px-3 py-1 text-xs text-white/55 ring-1 ring-white/10">
                  Secure
                </span>
              </div>

              {error && (
                <div className="mt-6 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-white/70">Email</label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@email.com"
                    autoComplete="email"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-white/70">Password</label>
                  <Input
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    required
                  />
                </div>

                <Button type="submit" className="w-full" loading={loading}>
                  Sign in
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-white/55">
                New here?{' '}
                <Link to="/register" className="font-medium text-violet-200 hover:text-violet-100">
                  Create an account
                </Link>
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
