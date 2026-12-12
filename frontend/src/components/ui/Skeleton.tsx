
/**
 * NEXUS AI - Skeleton Component
 * Developed by Niranjan Babu.
 */

import type { HTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

export function Skeleton({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-nexus-md',
        'bg-nexus-elevated',
        'motion-reduce:animate-none',
        className,
      )}
    />
  )
}
