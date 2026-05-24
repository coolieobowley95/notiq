import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import api from '../services/api'
import AppShell from '../components/AppShell'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import NoteCard from '../components/NoteCard'
import Card from '../components/ui/Card'
import Spinner from '../components/ui/Spinner'

export default function Dashboard() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    api
      .get('/notes')
      .then((res) => setNotes(res.data))
      .finally(() => setLoading(false))
  }, [])

  const deleteNote = async (id, e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!confirm('Delete this note?')) return
    await api.delete(`/notes/${id}`)
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return notes.filter((n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q))
  }, [notes, search])

  const colors = ['#7C3AED', '#38BDF8', '#10B981', '#F59E0B', '#EF4444', '#EC4899']
  const getColor = (id) => colors[id.charCodeAt(0) % colors.length]

  return (
    <AppShell
      title="Dashboard"
      right={
        <>
          <div className="hidden sm:block w-64">
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notes..." />
          </div>
          <Button as={Link} to="/notes/new" className="shrink-0">
            + New note
          </Button>
          <Button
            variant="ghost"
            size="md"
            className="hidden lg:inline-flex"
            onClick={() => {
              logout()
              navigate('/login')
            }}
          >
            Sign out
          </Button>
        </>
      }
    >
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">My notes</h1>
          <p className="mt-1 text-sm text-white/55">
            {notes.length} note{notes.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="sm:hidden">
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notes..." />
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass-card p-5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-white/10 animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-2/3 rounded bg-white/10 animate-pulse" />
                  <div className="h-3 w-1/3 rounded bg-white/10 animate-pulse" />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="h-3 w-full rounded bg-white/10 animate-pulse" />
                <div className="h-3 w-11/12 rounded bg-white/10 animate-pulse" />
                <div className="h-3 w-2/3 rounded bg-white/10 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <Card className="p-10 sm:p-12 text-center">
          <div className="mx-auto mb-4 h-12 w-12 rounded-3xl bg-white/6 ring-1 ring-white/10 grid place-items-center shadow-glass">
            <span className="text-lg">📝</span>
          </div>
          <div className="text-white font-semibold">{search ? 'No matches' : 'No notes yet'}</div>
          <p className="mt-2 text-sm text-white/55">
            {search ? 'Try a different search term.' : 'Create your first note and let AI summarize it.'}
          </p>
          {!search && (
            <div className="mt-6 flex justify-center">
              <Button as={Link} to="/notes/new">
                Create note
              </Button>
            </div>
          )}
        </Card>
      )}

      {!loading && filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((note) => (
            <NoteCard key={note.id} note={note} accent={getColor(note.id)} onDelete={(e) => deleteNote(note.id, e)} />
          ))}
        </div>
      )}

      {!loading && notes.length > 0 && (
        <div className="mt-10 flex items-center justify-center text-xs text-white/35">
          <span className="inline-flex items-center gap-2">
            <Spinner size="sm" className="border-t-cyan-300/80" /> Syncing via API
          </span>
        </div>
      )}
    </AppShell>
  )
}
