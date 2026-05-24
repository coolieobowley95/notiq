import { cn } from '../../lib/cn'
import Spinner from './Spinner'

export default function Button({
  as: Comp = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className,
  children,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 focus-visible:ring-offset-0 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary:
      'text-white bg-accent-gradient shadow-accent hover:shadow-[0_0_0_1px_rgba(124,58,237,0.35),0_24px_70px_rgba(124,58,237,0.20)]',
    secondary: 'text-white/90 bg-white/6 border border-white/10 hover:bg-white/8',
    ghost: 'text-white/80 hover:bg-white/6 border border-transparent hover:border-white/10',
    danger: 'text-rose-200 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/15',
  }

  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 text-sm',
    lg: 'h-11 px-5 text-sm',
  }

  return (
    <Comp
      disabled={disabled || loading}
      className={cn(base, variants[variant] || variants.primary, sizes[size] || sizes.md, className)}
      {...props}
    >
      {loading && <Spinner size="sm" className="border-t-white/90" />}
      {children}
    </Comp>
  )
}

