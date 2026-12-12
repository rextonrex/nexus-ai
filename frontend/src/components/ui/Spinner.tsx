
/**
 * NEXUS AI - Spinner Component
 * Developed by Niranjan Babu.
 */

import { LoaderCircle } from 'lucide-react'
import { cn } from '../../utils/cn'

type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl'

interface SpinnerProps {
  size?: SpinnerSize
  className?: string
}

const sizes: Record<SpinnerSize, number> = {
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
}

export function Spinner({
  size = 'md',
  className,
}: SpinnerProps) {
  return (
    <LoaderCircle
      size={sizes[size]}
      className={cn(
        'animate-spin text-nexus-accent',
        'motion-reduce:animate-none',
        className,
      )}
      aria-hidden="true"
    />
  )
}
