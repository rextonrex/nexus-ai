
/**
 * NEXUS AI - Status Badge Component
 *
 * Displays application and execution states.
 * Developed by Niranjan Babu.
 */

import type { HTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

type BadgeVariant =
  | 'default'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'primary'

interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: boolean
}

const variants: Record<BadgeVariant, string> = {
  default:
    'border-zinc-700 bg-zinc-800/50 text-zinc-400',

  success:
    'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',

  warning:
    'border-amber-500/20 bg-amber-500/10 text-amber-400',

  error:
    'border-red-500/20 bg-red-500/10 text-red-400',

  info:
    'border-blue-500/20 bg-blue-500/10 text-blue-400',

  primary:
    'border-violet-500/20 bg-violet-500/10 text-violet-400',
}

export function Badge({
  children,
  variant = 'default',
  dot = false,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-1.5',
        'rounded-full border px-2.5 py-1',
        'text-xs font-medium whitespace-nowrap',
        variants[variant],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          className="h-1.5 w-1.5 rounded-full bg-current"
          aria-hidden="true"
        />
      )}

      {children}
    </span>
  )
}
