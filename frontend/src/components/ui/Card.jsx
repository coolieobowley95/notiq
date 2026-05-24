import { cn } from '../../lib/cn'

export default function Card({ className, children, ...props }) {
  return (
    <div className={cn('glass-card', className)} {...props}>
      {children}
    </div>
  )
}

