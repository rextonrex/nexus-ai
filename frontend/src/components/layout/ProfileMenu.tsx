
/**
 * NEXUS AI - Developer Profile Menu
 * Developed by Niranjan Babu.
 */

import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

import {
  Settings,
  GitBranch,
  ExternalLink,
} from 'lucide-react'

import { APP_CONFIG } from '../../constants/app'

interface ProfileMenuProps {
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
}

export function ProfileMenu({
  isOpen,
  onToggle,
  onClose,
}: ProfileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        onClose()
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener(
      'pointerdown',
      handleOutsideClick,
    )

    document.addEventListener(
      'keydown',
      handleEscape,
    )

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick,
      )

      document.removeEventListener(
        'keydown',
        handleEscape,
      )
    }
  }, [isOpen, onClose])

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-label="Developer profile"
        aria-expanded={isOpen}
        title={APP_CONFIG.developer}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-nexus-primary/30 bg-nexus-primary/10 text-xs font-semibold text-nexus-accent transition-colors hover:bg-nexus-primary/20"
      >
        NB
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 z-50 mt-3 w-64 rounded-nexus-lg border border-nexus-border bg-nexus-surface shadow-2xl">
          <div className="border-b border-nexus-border p-4">
            <p className="text-sm font-semibold">
              {APP_CONFIG.developer}
            </p>

            <p className="mt-1 text-xs text-nexus-muted">
              Project Developer
            </p>

            <p className="mt-2 text-[11px] text-nexus-secondary">
              NEXUS AI Workspace
            </p>
          </div>

          <div className="space-y-1 p-2">
            <Link
              to="/settings"
              onClick={onClose}
              className="flex items-center gap-3 rounded-nexus-md px-3 py-2.5 text-sm text-nexus-muted hover:bg-nexus-hover hover:text-nexus-text"
            >
              <Settings size={16} />
              Workspace settings
            </Link>

            <a
              href="https://github.com/rextonrex/nexus-ai"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center gap-3 rounded-nexus-md px-3 py-2.5 text-sm text-nexus-muted hover:bg-nexus-hover hover:text-nexus-text"
            >
              <GitBranch size={16} />

              <span className="flex-1">
                GitHub repository
              </span>

              <ExternalLink size={12} />
            </a>
          </div>

          <div className="border-t border-nexus-border px-4 py-3 text-[11px] text-nexus-secondary">
            {APP_CONFIG.name} · v{APP_CONFIG.version}
          </div>
        </div>
      )}
    </div>
  )
}
