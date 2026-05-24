import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../services/api'
import FlashcardModal from '../components/FlashcardModal'
import AppShell from '../components/AppShell'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Textarea from '../components/ui/Textarea'
import Card from '../components/ui/Card'
import Spinner from '../components/ui/Spinner'

export default function NoteEditor() {
  const { id } = useParams()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [summary, setSummary] = useState('')
  const [flashcards, setFlashcards] = useState(null)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(() => !id)
  const [summarising, setSummarising] = useState(false)
  const [generatingCards, setGeneratingCards] = useState(false)
  const navigate = useNavigate()
  const isNew = !id

  useEffect(() => {
    if (isNew) {
      Promise.resolve().then(() => setLoading(false))
      Promise.resolve().then(() => {
        setTitle('')
        setContent('')
        setSummary('')
      })
      return
    }

    Promise.resolve().then(() => setLoading(true))
    api
      .get(`/notes/${id}`)
      .then((res) => {
        setTitle(res.data.title)
        setContent(res.data.content)
        if (res.data.summary) setSummary(res.data.summary)
      })
      .finally(() => setLoading(false))
  }, [id, isNew])

  const canAct = useMemo(() => content.trim().length > 0, [content])
  const canSave = useMemo(() => title.trim().length > 0 && content.trim().length > 0, [title, content])

  const handleSave = async () => {
    if (!canSave) return
    setSaving(true)
    try {
      if (isNew) await api.post('/notes', { title, content })
      else await api.put(`/notes/${id}`, { title, content })
      navigate('/')
    } finally {
      setSaving(false)
    }
  }

  const handleSummarise = async () => {
    if (!canAct) return
    setSummarising(true)
    setSummary('')
    try {
      const res = await api.post('/ai/summarise', { content })
      setSummary(res.data.summary)
      if (!isNew) await api.put(`/notes/${id}`, { title, content, summary: res.data.summary })
    } catch {
      setSummary('Failed to summarise. Please try again.')
    } finally {
      setSummarising(false)
    }
  }

  const handleFlashcards = async () => {
    if (!canAct) return
    setGeneratingCards(true)
    try {
      const res = await api.post('/ai/flashcards', { content })
      setFlashcards(res.data.flashcards)
    } catch {
      alert('Failed to generate flashcards. Please try again.')
    } finally {
      setGeneratingCards(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen app-bg grid place-items-center">
        <div className="glass-card px-6 py-5 flex items-center gap-3">
          <Spinner />
          <div className="text-sm text-white/70">Loading note…</div>
        </div>
      </div>
    )
  }

  return (
    <AppShell
      title={isNew ? 'New note' : 'Edit note'}
      right={
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={handleSummarise}
            disabled={summarising || !canAct}
            loading={summarising}
          >
            ✦ Summarise
          </Button>
          <Button
            variant="secondary"
            onClick={handleFlashcards}
            disabled={generatingCards || !canAct}
            loading={generatingCards}
            className="hidden sm:inline-flex"
          >
            ⚡ Flashcards
          </Button>
          <Button onClick={handleSave} disabled={saving || !canSave} loading={saving}>
            {isNew ? 'Create note' : 'Save'}
          </Button>
        </div>
      }
    >
      <div className="mx-auto w-full max-w-3xl space-y-4">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/55 hover:text-white/80">
            <span className="text-base">←</span>
            Back to notes
          </Link>
          <Button
            variant="secondary"
            onClick={handleFlashcards}
            disabled={generatingCards || !canAct}
            loading={generatingCards}
            className="sm:hidden"
          >
            ⚡ Flashcards
          </Button>
        </div>

        <Card className="p-5 sm:p-6">
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-white/70">Title</label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Note title…"
                className="text-base"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-white/70">Content</label>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing your note…"
                className="min-h-[45vh] resize-none text-base leading-relaxed"
              />
              <div className="mt-2 flex items-center justify-between text-xs text-white/35">
                <span>Tip: Paste long text, then summarise.</span>
                <span>{content.length.toLocaleString()} chars</span>
              </div>
            </div>
          </div>
        </Card>

        {summary && (
          <Card className="p-5 sm:p-6 ring-1 ring-violet-500/20">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-2xl bg-violet-500/15 ring-1 ring-violet-500/25 grid place-items-center">
                  <span className="text-sm text-violet-200">✦</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">AI summary</div>
                  <div className="text-xs text-white/45">Generated from your note content</div>
                </div>
              </div>
              <span className="hidden sm:inline-flex rounded-full bg-white/5 px-3 py-1 text-xs text-white/55 ring-1 ring-white/10">
                Premium
              </span>
            </div>

            <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-violet-100/85">{summary}</div>
          </Card>
        )}
      </div>

      {flashcards && <FlashcardModal flashcards={flashcards} onClose={() => setFlashcards(null)} />}
    </AppShell>
  )
}
