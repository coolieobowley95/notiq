import { cn } from '../../lib/cn'

export default function Spinner({ className, size = 'md' }) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-5 w-5 border-2',
    lg: 'h-6 w-6 border-2',
  }

  return (
    <span
      aria-label="Loading"
      className={cn(
        'inline-block animate-spin rounded-full border-white/20 border-t-violet-400',
        sizes[size] || sizes.md,
        className
      )}
    />
  )
}

