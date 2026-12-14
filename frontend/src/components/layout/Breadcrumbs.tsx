
/**
 * NEXUS AI - Dynamic Breadcrumbs
 * Developed by Niranjan Babu.
 */

import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

import { NAVIGATION_ITEMS } from '../../constants/navigation'

export function Breadcrumbs() {
  const location = useLocation()

  const currentPage = NAVIGATION_ITEMS.find(
    (item) => item.path === location.pathname,
  )

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex min-w-0 items-center gap-2 text-sm"
    >
      <Link
        to="/"
        className="shrink-0 text-nexus-muted transition-colors hover:text-nexus-text"
      >
        Workspace
      </Link>

      <ChevronRight
        size={14}
        className="shrink-0 text-nexus-secondary"
        aria-hidden="true"
      />

      <span
        aria-current="page"
        className="truncate font-medium text-nexus-text"
      >
        {currentPage?.label ?? 'Page not found'}
      </span>
    </nav>
  )
}
