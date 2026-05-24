import { useState } from 'react'
import Modal from './ui/Modal'
import Button from './ui/Button'

export default function FlashcardModal({ flashcards, onClose }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const current = flashcards?.[index]
  const next = () => {
    setIndex((index + 1) % flashcards.length)
    setFlipped(false)
  }
  const prev = () => {
    setIndex((index - 1 + flashcards.length) % flashcards.length)
    setFlipped(false)
  }

  if (!flashcards?.length) return null

  return (
    <Modal
      open
      onClose={onClose}
      title="Flashcards"
      description="Click the card to flip. Use arrows to navigate."
      className="max-w-2xl"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">
          <span className="text-xs font-medium text-white/70">⚡</span>
          <span className="text-xs font-medium text-white/70">
            {index + 1} / {flashcards.length}
          </span>
        </div>

        <Button variant="ghost" size="sm" className="px-2.5" onClick={onClose}>
          ✕
        </Button>
      </div>

      <div className="mt-4 flex gap-1.5">
        {flashcards.map((_, i) => (
          <div
            key={i}
            className="h-1 flex-1 rounded-full transition"
            style={{ background: i === index ? 'rgba(167,139,250,0.85)' : 'rgba(255,255,255,0.10)' }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        className="group mt-5 w-full rounded-3xl border border-white/10 bg-white/5 px-6 py-10 text-left shadow-glass backdrop-blur-xl transition hover:bg-white/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/40"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/60 ring-1 ring-white/10">
            {flipped ? 'Answer' : 'Question'} — click to flip
          </span>
          <span className="text-xs text-white/40">N O T I Q</span>
        </div>

        <div className="mt-6">
          <p className="text-center text-base leading-relaxed text-white">
            {flipped ? current.answer : current.question}
          </p>
        </div>
      </button>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <Button variant="secondary" onClick={prev}>
          ← Prev
        </Button>
        <Button variant="primary" onClick={() => setFlipped((v) => !v)}>
          Flip
        </Button>
        <Button variant="secondary" onClick={next}>
          Next →
        </Button>
      </div>
    </Modal>
  )
}

