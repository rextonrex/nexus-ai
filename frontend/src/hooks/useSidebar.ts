
/**
 * NEXUS AI - Sidebar State Hook
 * Developed by Niranjan Babu.
 */

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'nexus-ai-sidebar-collapsed'

export function useSidebar() {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        String(isCollapsed),
      )
    } catch {
      // Sidebar remains functional if storage is unavailable.
    }
  }, [isCollapsed])

  function toggleSidebar() {
    setIsCollapsed((previous) => !previous)
  }

  return {
    isCollapsed,
    toggleSidebar,
  }
}
