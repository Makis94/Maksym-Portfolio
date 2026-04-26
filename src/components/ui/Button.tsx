import { cn } from '@/utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  as?: 'button' | 'a'
  href?: string
  target?: string
  rel?: string
}

export function Button({ variant = 'primary', as = 'button', href, className, children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all duration-200 cursor-pointer'
  const variants = {
    primary: 'bg-violet-600 text-white hover:bg-violet-500 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40',
    outline: 'border border-violet-500/50 text-violet-300 hover:bg-violet-500/10 hover:border-violet-400',
    ghost: 'text-slate-400 hover:text-white hover:bg-white/5',
  }

  if (as === 'a') {
    return (
      <a href={href} className={cn(base, variants[variant], className)} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }

  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  )
}
