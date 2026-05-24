import { cn } from '../../lib/cn'

export default function Modal({ open = true, onClose, title, description, children, className }) {
  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <button
        aria-label="Close modal"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={cn(
          'relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-base-850/70 shadow-glow backdrop-blur-xl',
          'animate-[modalIn_160ms_ease-out]',
          className
        )}
      >
        {(title || description) && (
          <div className="px-6 pt-6">
            {title && <h2 className="text-base font-semibold text-white">{title}</h2>}
            {description && <p className="mt-1 text-sm text-white/55">{description}</p>}
          </div>
        )}
        <div className="px-6 pb-6 pt-5">{children}</div>
      </div>
    </div>
  )
}

