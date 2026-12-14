
/**
 * NEXUS AI - Notification Panel
 * Developed by Niranjan Babu.
 */

import { useEffect, useRef } from 'react'
import { Bell, BellOff, X } from 'lucide-react'

interface NotificationPanelProps {
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
}

export function NotificationPanel({
  isOpen,
  onToggle,
  onClose,
}: NotificationPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !panelRef.current?.contains(event.target)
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
    <div ref={panelRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        title="Notifications"
        aria-label="Notifications"
        aria-expanded={isOpen}
        className="flex h-10 w-10 items-center justify-center rounded-nexus-md text-nexus-muted transition-colors hover:bg-nexus-hover hover:text-nexus-text"
      >
        <Bell size={19} aria-hidden="true" />
      </button>

      {isOpen && (
        <section
          aria-label="Notification panel"
          className="absolute top-full right-0 z-50 mt-3 w-[min(20rem,calc(100vw-6rem))] rounded-nexus-lg border border-nexus-border bg-nexus-surface shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-nexus-border p-4">
            <h2 className="text-sm font-semibold">
              Notifications
            </h2>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className="rounded p-1 text-nexus-muted hover:bg-nexus-hover"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex flex-col items-center px-6 py-10 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-nexus-elevated">
              <BellOff
                size={22}
                className="text-nexus-muted"
              />
            </div>

            <p className="text-sm font-medium">
              You're all caught up
            </p>

            <p className="mt-2 text-xs leading-relaxed text-nexus-muted">
              Agent updates, project events and system
              notifications will appear here when available.
            </p>
          </div>
        </section>
      )}
    </div>
  )
}
