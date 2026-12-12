
/**
 * NEXUS AI - Reusable Textarea Component
 * Developed by Niranjan Babu.
 */

import { useId } from 'react'
import type { TextareaHTMLAttributes } from 'react'

import { cn } from '../../utils/cn'

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
}

export function Textarea({
  label,
  error,
  helperText,
  className,
  id,
  rows = 5,
  ...props
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const descriptionId = `${textareaId}-description`

  return (
    <div className="w-full space-y-2">

      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-nexus-text"
        >
          {label}
        </label>
      )}

      <textarea
        {...props}
        id={textareaId}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error || helperText
            ? descriptionId
            : undefined
        }
        className={cn(
          'w-full resize-y rounded-nexus-md',
          'border border-nexus-border',
          'bg-nexus-background px-3 py-3',
          'text-sm leading-relaxed text-nexus-text',
          'placeholder:text-nexus-secondary',
          'transition-colors',
          'focus:border-nexus-primary',
          'focus:outline-none focus:ring-2',
          'focus:ring-nexus-primary/20',
          'disabled:cursor-not-allowed',
          'disabled:opacity-50',
          error && 'border-nexus-error',
          className,
        )}
      />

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
