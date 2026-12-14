
/**
 * NEXUS AI - Workspace Command Palette
 * Developed by Niranjan Babu.
 */

import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  Search,
  ArrowUpRight,
  SearchX,
} from 'lucide-react'

import { NAVIGATION_ITEMS } from '../../constants/navigation'

export function WorkspaceSearch() {
  const [query, setQuery] = useState('')

  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const navigate = useNavigate()

  const filteredItems = NAVIGATION_ITEMS.filter(
    (item) =>
      `${item.label} ${item.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )

  function openSearch() {
    const dialog = dialogRef.current

    if (dialog && !dialog.open) {
      setQuery('')
      dialog.showModal()
      inputRef.current?.focus()
    }
  }

  function closeSearch() {
    dialogRef.current?.close()
    setQuery('')
  }

  function selectPage(path: string) {
    closeSearch()
    navigate(path)
  }

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault()

        const dialog = dialogRef.current

        if (dialog?.open) {
          dialog.close()
          setQuery('')
        } else if (dialog) {
          setQuery('')
          dialog.showModal()
          inputRef.current?.focus()
        }
      }
    }

    window.addEventListener('keydown', handleShortcut)

    return () => {
      window.removeEventListener(
        'keydown',
        handleShortcut,
      )
    }
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={openSearch}
        aria-label="Search workspace"
        aria-haspopup="dialog"
        className="flex h-10 w-10 items-center justify-center gap-3 rounded-nexus-md border border-nexus-border bg-nexus-background text-sm text-nexus-muted transition-colors hover:border-nexus-border-hover sm:w-64 sm:justify-start sm:px-3"
      >
        <Search size={17} aria-hidden="true" />

        <span className="hidden flex-1 text-left sm:block">
          Search workspace...
        </span>

        <kbd className="hidden rounded border border-nexus-border px-1.5 py-0.5 font-mono text-[10px] sm:block">
          ⌘ K
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Workspace search"
        onClose={() => setQuery('')}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeSearch()
          }
        }}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-nexus-xl border border-nexus-border bg-nexus-surface text-nexus-text shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 border-b border-nexus-border px-5 py-4">
          <Search
            size={21}
            className="shrink-0 text-nexus-accent"
          />

          <input
            ref={inputRef}
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            onKeyDown={(event) => {
              if (
                event.key === 'Enter' &&
                filteredItems.length > 0
              ) {
                event.preventDefault()
                selectPage(filteredItems[0].path)
              }
            }}
            aria-label="Search application pages"
            placeholder="Search pages and modules..."
            className="min-w-0 flex-1 bg-transparent text-sm text-nexus-text outline-none placeholder:text-nexus-secondary"
          />

          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="rounded border border-nexus-border px-2 py-1 text-[10px] text-nexus-muted hover:bg-nexus-hover"
          >
            ESC
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3">
          <p className="mb-2 px-3 py-1 text-[10px] font-semibold tracking-widest text-nexus-secondary uppercase">
            Workspace navigation
          </p>

          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
              <SearchX
                size={32}
                className="text-nexus-secondary"
              />

              <p className="text-sm font-medium">
                No results found
              </p>

              <p className="text-xs text-nexus-muted">
                Try searching for another module.
              </p>
            </div>
          ) : (
            filteredItems.map((item) => {
              const Icon = item.icon

              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => selectPage(item.path)}
                  className="group flex w-full items-center gap-3 rounded-nexus-md px-3 py-3 text-left transition-colors hover:bg-nexus-hover"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-nexus-md bg-nexus-primary/10">
                    <Icon
                      size={18}
                      className="text-nexus-accent"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">
                      {item.label}
                    </p>

                    <p className="mt-1 truncate text-xs text-nexus-muted">
                      {item.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-nexus-secondary group-hover:text-nexus-accent"
                  />
                </button>
              )
            })
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 border-t border-nexus-border px-5 py-3 text-[11px] text-nexus-muted">
          <span>Enter — Open first result</span>
          <span>Esc — Close search</span>
        </div>
      </dialog>
    </>
  )
}
