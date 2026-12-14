
/**
 * NEXUS AI - Application Sidebar
 * Developed by Niranjan Babu.
 */

import { NavLink } from 'react-router-dom'

import {
  BrainCircuit,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'

import { NAVIGATION_ITEMS } from '../../constants/navigation'
import { APP_CONFIG } from '../../constants/app'
import { cn } from '../../utils/cn'

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

export function Sidebar({
  isCollapsed,
  onToggle,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        'sticky top-0 flex h-dvh shrink-0 flex-col',
        'border-r border-nexus-border',
        'bg-nexus-surface',
        'transition-[width] duration-200 ease-in-out',
        'motion-reduce:transition-none',
        isCollapsed ? 'w-[72px]' : 'w-64',
      )}
    >

      {/* Workspace branding */}

      <div
        className={cn(
          'flex h-20 shrink-0 items-center',
          'border-b border-nexus-border',
          isCollapsed
            ? 'justify-center px-2'
            : 'gap-3 px-5',
        )}
      >

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-nexus-lg border border-nexus-primary/30 bg-nexus-primary/10">

          <BrainCircuit
            size={23}
            className="text-nexus-accent"
            aria-hidden="true"
          />

        </div>

        {!isCollapsed && (
          <div className="min-w-0">

            <p className="truncate text-lg font-bold tracking-tight">
              {APP_CONFIG.name}
            </p>

            <p className="truncate text-[11px] text-nexus-muted">
              Engineering Studio
            </p>

          </div>
        )}

      </div>

      {/* Collapse control */}

      <div className="px-3 pt-4">

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={!isCollapsed}
          aria-controls="workspace-navigation"
          aria-label={
            isCollapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }
          title={
            isCollapsed
              ? 'Expand sidebar'
              : 'Collapse sidebar'
          }
          className={cn(
            'flex h-10 w-full items-center',
            'rounded-nexus-md text-nexus-muted',
            'transition-colors hover:bg-nexus-hover',
            'hover:text-nexus-text',
            isCollapsed
              ? 'justify-center'
              : 'gap-3 px-3',
          )}
        >

          {isCollapsed ? (
            <PanelLeftOpen size={19} />
          ) : (
            <PanelLeftClose size={19} />
          )}

          {!isCollapsed && (
            <span className="text-xs">
              Collapse sidebar
            </span>
          )}

        </button>

      </div>

      {/* Main navigation */}

      <nav
        id="workspace-navigation"
        aria-label="Workspace navigation"
        className="min-h-0 flex-1 overflow-y-auto px-3 py-5"
      >

        {!isCollapsed && (
          <p className="mb-3 px-3 text-[10px] font-semibold tracking-widest text-nexus-secondary uppercase">
            Workspace
          </p>
        )}

        <div className="space-y-1.5">

          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                title={item.label}
                aria-label={item.label}
                className={({ isActive }) =>
                  cn(
                    'group relative flex h-11 items-center',
                    'rounded-nexus-md',
                    'text-sm font-medium',
                    'transition-colors duration-150',
                    isCollapsed
                      ? 'justify-center'
                      : 'gap-3 px-3',
                    isActive
                      ? 'bg-nexus-primary/10 text-nexus-accent'
                      : 'text-nexus-muted hover:bg-nexus-hover hover:text-nexus-text',
                  )
                }
              >

                {({ isActive }) => (
                  <>

                    {isActive && (
                      <span
                        className="absolute top-2 bottom-2 left-0 w-0.5 rounded-full bg-nexus-accent"
                        aria-hidden="true"
                      />
                    )}

                    <Icon
                      size={19}
                      strokeWidth={1.8}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    {!isCollapsed && (
                      <span className="truncate">
                        {item.label}
                      </span>
                    )}

                  </>
                )}

              </NavLink>
            )
          })}

        </div>

      </nav>

      {/* Application information */}

      {!isCollapsed && (
        <div className="mx-3 mb-4 rounded-nexus-md border border-nexus-border bg-nexus-background p-3">

          <div className="flex items-center gap-2">

            <span className="h-2 w-2 rounded-full bg-nexus-accent" />

            <p className="text-xs font-medium">
              Development Mode
            </p>

          </div>

          <p className="mt-2 text-[11px] text-nexus-muted">
            Version {APP_CONFIG.version}
          </p>

        </div>
      )}

      {/* Developer profile */}

      <div
        className={cn(
          'flex shrink-0 items-center',
          'border-t border-nexus-border py-4',
          isCollapsed
            ? 'justify-center px-2'
            : 'gap-3 px-5',
        )}
      >

        <div
          title={APP_CONFIG.developer}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-nexus-primary/20 bg-nexus-primary/10 text-xs font-semibold text-nexus-accent"
        >
          NB
        </div>

        {!isCollapsed && (
          <div className="min-w-0">

            <p className="truncate text-xs font-semibold">
              {APP_CONFIG.developer}
            </p>

            <p className="mt-1 text-[11px] text-nexus-muted">
              Developer
            </p>

          </div>
        )}

      </div>

    </aside>
  )
}
