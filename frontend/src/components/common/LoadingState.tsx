
/**
 * NEXUS AI - Loading State
 * Developed by Niranjan Babu.
 */

import { Spinner } from '../ui/Spinner'
import { cn } from '../../utils/cn'

interface LoadingStateProps {
  title?: string
  description?: string
  className?: string
}

export function LoadingState({
  title = 'Loading...',
  description = 'Please wait while we prepare your workspace.',
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex min-h-64 flex-col',
        'items-center justify-center',
        'gap-4 px-6 py-12 text-center',
        className,
      )}
    >
      <Spinner size="xl" />

      <div>
        <h3 className="text-base font-semibold text-nexus-text">
          {title}
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-nexus-muted">
          {description}
        </p>
      </div>
    </div>
  )
}
