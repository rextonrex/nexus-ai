
/**
 * NEXUS AI - Reusable Button Component
 * Developed by Niranjan Babu.
 */

import type { ButtonHTMLAttributes } from 'react'
import { LoaderCircle } from 'lucide-react'
import { cn } from '../../utils/cn'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger'

type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-nexus-primary-hover text-white hover:bg-violet-800',

  secondary:
    'bg-nexus-elevated text-nexus-text hover:bg-nexus-hover',

  outline:
    'border border-nexus-border text-nexus-text hover:bg-nexus-hover',

  ghost:
    'text-nexus-muted hover:bg-nexus-hover hover:text-nexus-text',

  danger:
    'bg-red-600 text-white hover:bg-red-700',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
  icon: 'h-10 w-10',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'rounded-nexus-md font-medium',
        'transition-colors duration-200',
        'disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {isLoading && (
        <LoaderCircle
          size={16}
          className="animate-spin"
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  )
}
