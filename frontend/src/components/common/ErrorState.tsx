
/**
 * NEXUS AI - Error State
 * Developed by Niranjan Babu.
 */

import {
  CircleAlert,
  RefreshCw,
} from 'lucide-react'

import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'We could not complete your request. Please try again.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        'flex min-h-64 flex-col',
        'items-center justify-center',
        'gap-4 px-6 py-12 text-center',
        className,
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-nexus-xl border border-red-500/20 bg-red-500/10">

        <CircleAlert
          size={30}
          className="text-red-400"
          aria-hidden="true"
        />

      </div>

      <div role="alert">
        <h3 className="text-lg font-semibold text-nexus-text">
          {title}
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-nexus-muted">
          {description}
        </p>
      </div>

      {onRetry && (
        <Button
          variant="outline"
          onClick={onRetry}
        >
          <RefreshCw size={16} />
          Try Again
        </Button>
      )}
    </div>
  )
}
