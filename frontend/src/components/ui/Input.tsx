
/**
 * NEXUS AI - Reusable Input Component
 * Developed by Niranjan Babu.
 */

import { useId } from 'react'
import type {
  InputHTMLAttributes,
  ReactNode,
} from 'react'

import { cn } from '../../utils/cn'

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: ReactNode
}

export function Input({
  label,
  error,
  helperText,
  leftIcon,
  className,
  id,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const descriptionId = `${inputId}-description`

  return (
    <div className="w-full space-y-2">

      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-nexus-text"
        >
          {label}
        </label>
      )}

      <div className="relative">

        {leftIcon && (
          <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-nexus-muted">
            {leftIcon}
          </div>
        )}

        <input
          {...props}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error || helperText
              ? descriptionId
              : undefined
          }
          className={cn(
            'h-11 w-full rounded-nexus-md',
            'border border-nexus-border',
            'bg-nexus-background px-3',
            'text-sm text-nexus-text',
            'placeholder:text-nexus-secondary',
            'transition-colors',
            'focus:border-nexus-primary',
            'focus:outline-none focus:ring-2',
            'focus:ring-nexus-primary/20',
            'disabled:cursor-not-allowed',
            'disabled:opacity-50',
            leftIcon && 'pl-10',
            error && 'border-nexus-error',
            className,
          )}
        />

      </div>

      {(error || helperText) && (
        <p
          id={descriptionId}
          className={cn(
            'text-xs',
            error
              ? 'text-nexus-error'
              : 'text-nexus-muted',
          )}
        >
          {error || helperText}
        </p>
      )}

    </div>
  )
}
