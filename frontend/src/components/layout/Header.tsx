
/**
 * NEXUS AI - Application Header
 * Developed by Niranjan Babu.
 */

import { useCallback, useState } from 'react'

import {
  PanelLeftOpen,
  PanelLeftClose,
} from 'lucide-react'

import { Breadcrumbs } from './Breadcrumbs'
import { WorkspaceSearch } from './WorkspaceSearch'
import { NotificationPanel } from './NotificationPanel'
import { ProfileMenu } from './ProfileMenu'

import { APP_CONFIG } from '../../constants/app'

interface HeaderProps {
  isCollapsed: boolean
  onToggleSidebar: () => void
}

type ActivePanel = 'notifications' | 'profile' | null

export function Header({
  isCollapsed,
  onToggleSidebar,
}: HeaderProps) {
  const [activePanel, setActivePanel] =
    useState<ActivePanel>(null)

  const closePanel = useCallback(() => {
    setActivePanel(null)
  }, [])

  return (
    <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between gap-4 border-b border-nexus-border bg-nexus-surface/95 px-4 backdrop-blur-xl lg:px-6">

      {/* Left section */}

      <div className="flex min-w-0 items-center gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={
            isCollapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }
          aria-expanded={!isCollapsed}
          aria-controls="workspace-navigation"
          title="Toggle sidebar"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-nexus-md text-nexus-muted transition-colors hover:bg-nexus-hover hover:text-nexus-text"
        >
          {isCollapsed ? (
            <PanelLeftOpen size={19} />
          ) : (
            <PanelLeftClose size={19} />
          )}
        </button>

        <div className="hidden h-6 w-px shrink-0 bg-nexus-border sm:block" />

        <div className="hidden min-w-0 md:block">
          <Breadcrumbs />
        </div>
      </div>

      {/* Right section */}

      <div className="flex shrink-0 items-center gap-2 lg:gap-4">
        <WorkspaceSearch />

        {/* Backend connection placeholder */}

        <div
          title="Backend integration is pending"
          className="hidden items-center gap-2 xl:flex"
        >
          <span className="h-2 w-2 rounded-full bg-nexus-secondary" />

          <span className="text-xs text-nexus-muted">
            Not connected
          </span>
        </div>

        <div className="hidden h-6 w-px bg-nexus-border lg:block" />

        <NotificationPanel
          isOpen={activePanel === 'notifications'}
          onToggle={() =>
            setActivePanel((previous) =>
              previous === 'notifications'
                ? null
                : 'notifications',
            )
          }
          onClose={closePanel}
        />

        <ProfileMenu
          isOpen={activePanel === 'profile'}
          onToggle={() =>
            setActivePanel((previous) =>
              previous === 'profile'
                ? null
                : 'profile',
            )
          }
          onClose={closePanel}
        />

        <span className="hidden font-mono text-[10px] text-nexus-secondary 2xl:block">
          v{APP_CONFIG.version}
        </span>
      </div>
    </header>
  )
}
