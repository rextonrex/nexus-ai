
/**
 * NEXUS AI - Metric Card Component
 *
 * Displays dashboard KPIs and operational metrics.
 * Developed by Niranjan Babu.
 */

import type { LucideIcon } from 'lucide-react'
import { Card } from './Card'
import { cn } from '../../utils/cn'

interface MetricCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  className?: string
}

export function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  className,
}: MetricCardProps) {
  return (
    <Card
      className={cn(
        'p-5 transition-colors',
        'hover:border-nexus-border-hover',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">

        <p className="text-sm font-medium text-nexus-muted">
          {title}
        </p>

        <div className="flex h-9 w-9 items-center justify-center rounded-nexus-md bg-nexus-primary/10">

          <Icon
            size={18}
            className="text-nexus-accent"
            aria-hidden="true"
          />

        </div>

      </div>

      <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-nexus-text">
        {value}
      </p>

      {description && (
        <p className="mt-2 text-xs text-nexus-muted">
          {description}
        </p>
      )}

    </Card>
  )
}
