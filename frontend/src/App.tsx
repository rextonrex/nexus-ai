
/**
 * NEXUS AI - Main Application
 * Developed by Niranjan Babu.
 */

import { BrowserRouter } from 'react-router-dom'

import { Sidebar } from './components/layout/Sidebar'
import { Header } from './components/layout/Header'

import { AppRoutes } from './routes/AppRoutes'
import { useSidebar } from './hooks/useSidebar'
import { APP_CONFIG } from './constants/app'

function App() {
  const {
    isCollapsed,
    toggleSidebar,
  } = useSidebar()

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-nexus-background text-nexus-text">

        {/* Application sidebar */}

        <Sidebar
          isCollapsed={isCollapsed}
          onToggle={toggleSidebar}
        />

        {/* Main application workspace */}

        <div className="flex min-w-0 flex-1 flex-col">

          {/* Application header */}

          <Header
            isCollapsed={isCollapsed}
            onToggleSidebar={toggleSidebar}
          />

          {/* Routed page content */}

          <main className="flex-1 p-6 lg:p-8">
            <AppRoutes />
          </main>

          {/* Application footer */}

          <footer className="border-t border-nexus-border px-6 py-5">
            <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-nexus-muted">

              <p>
                {APP_CONFIG.name} · v{APP_CONFIG.version}
              </p>

              <p>
                Developed by {APP_CONFIG.developer}
              </p>

              <p>
                {APP_CONFIG.copyright}
              </p>

            </div>
          </footer>

        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
