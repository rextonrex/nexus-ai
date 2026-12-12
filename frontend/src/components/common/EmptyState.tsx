
/**
 * NEXUS AI - Empty State
 * Developed by Niranjan Babu.
 */

import {
  FolderOpen,
  Plus,
  type LucideIcon,
} from 'lucide-react'

import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

interface EmptyStateProps {
  title: string
  description?: string
  icon?: LucideIcon
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function EmptyState({
  title,
  description,
  icon: Icon = FolderOpen,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex min-h-64 flex-col',
        'items-center justify-center',
        'gap-4 px-6 py-12 text-center',
        className,
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-nexus-xl border border-nexus-border bg-nexus-elevated">

        <Icon
          size={30}
          className="text-nexus-muted"
          aria-hidden="true"
        />

      </div>

      <div>
        <h3 className="text-lg font-semibold text-nexus-text">
          {title}
        </h3>

        {description && (
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-nexus-muted">
            {description}
          </p>
        )}
      </div>

      {actionLabel && onAction && (
        <Button onClick={onAction}>
          <Plus size={16} />
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
