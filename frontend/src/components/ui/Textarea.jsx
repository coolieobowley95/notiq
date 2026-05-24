import { cn } from '../../lib/cn'

export default function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        'w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition',
        'focus:border-violet-400/40 focus:ring-2 focus:ring-violet-400/20',
        className
      )}
      {...props}
    />
  )
}

