import { Link } from 'react-router-dom'
import { cn } from '../lib/cn'
import Button from './ui/Button'

const badgeStyles = {
  summary: 'bg-violet-500/10 text-violet-200 ring-1 ring-violet-500/20',
}

export default function NoteCard({ note, accent, onDelete }) {
  return (
    <Link
      to={`/notes/${note.id}`}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-glass backdrop-blur-xl',
        'transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-glow'
      )}
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <div className="absolute inset-0 bg-card-gradient" />
        <div
          className="absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl"
          style={{ background: `${accent}33` }}
        />
      </div>

      <div className="relative p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="h-10 w-10 shrink-0 rounded-2xl grid place-items-center text-white text-sm font-bold shadow-glow ring-1 ring-white/10"
              style={{ background: accent }}
            >
              {note.title?.[0]?.toUpperCase() || 'N'}
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-white">{note.title || 'Untitled'}</h3>
              <p className="mt-0.5 text-xs text-white/45">
                {new Date(note.updatedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>
          </div>

          <Button
            variant="danger"
            size="sm"
            className="opacity-0 group-hover:opacity-100 transition-opacity px-2.5"
            onClick={onDelete}
            title="Delete note"
          >
            Delete
          </Button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-white/60 line-clamp-4">{note.content}</p>

        <div className="mt-4 flex items-center gap-2">
          {note.summary && (
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium',
                badgeStyles.summary
              )}
            >
              ✦ AI summary
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

