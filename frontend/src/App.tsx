
import { useState } from 'react'

import {
  BrainCircuit,
  FolderKanban,
  Activity,
  Bot,
  ChartNoAxesCombined,
} from 'lucide-react'

import { Button } from './components/ui/Button'
import { Badge } from './components/ui/Badge'
import { Card } from './components/ui/Card'
import { Skeleton } from './components/ui/Skeleton'
import { MetricCard } from './components/ui/MetricCard'

import { LoadingState } from './components/common/LoadingState'
import { EmptyState } from './components/common/EmptyState'
import { ErrorState } from './components/common/ErrorState'

import { APP_CONFIG } from './constants/app'

type ViewState =
  | 'loading'
  | 'skeleton'
  | 'empty'
  | 'error'
  | 'success'

const views: ViewState[] = [
  'loading',
  'skeleton',
  'empty',
  'error',
  'success',
]

function App() {
  const [view, setView] = useState<ViewState>('success')

  function simulateRequest() {
    setView('loading')

    window.setTimeout(() => {
      setView((current) =>
        current === 'loading' ? 'success' : current,
      )
    }, 2500)
  }

  return (
    <main className="min-h-screen bg-nexus-background text-nexus-text">

      <div className="mx-auto max-w-6xl px-6 py-12">

        <header className="mb-8">

          <div className="mb-8 flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-nexus-lg border border-nexus-primary/30 bg-nexus-primary/10">

              <BrainCircuit
                size={26}
                className="text-nexus-accent"
              />

            </div>

            <div>
              <h1 className="text-xl font-bold">
                NEXUS AI
              </h1>

              <p className="text-xs text-nexus-muted">
                Autonomous Intelligence Platform
              </p>
            </div>

          </div>

          <Badge variant="primary" dot>
            Design System Preview
          </Badge>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight">
            Application States
          </h2>

          <p className="mt-2 text-sm text-nexus-muted">
            Preview reusable loading, empty,
            error and success states.
          </p>

        </header>

        <div className="mb-6 flex flex-wrap gap-2">

          {views.map((item) => (
            <Button
              key={item}
              variant={view === item ? 'primary' : 'outline'}
              onClick={() => setView(item)}
              aria-pressed={view === item}
              className="capitalize"
            >
              {item}
            </Button>
          ))}

        </div>

        <Card className="min-h-80 p-6">

          {view === 'loading' && (
            <LoadingState
              title="Preparing workspace"
              description="Please wait while your engineering workspace is being prepared."
            />
          )}

          {view === 'skeleton' && (
            <div
              role="status"
              aria-label="Loading dashboard metrics"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >

              {Array.from({ length: 4 }).map((_, index) => (
                <Card
                  key={index}
                  className="space-y-4 p-5"
                >
                  <div className="flex items-center justify-between">

                    <Skeleton className="h-4 w-24" />

                    <Skeleton className="h-9 w-9" />

                  </div>

                  <Skeleton className="h-9 w-16" />

                  <Skeleton className="h-3 w-full" />

                </Card>
              ))}

            </div>
          )}

          {view === 'empty' && (
            <EmptyState
              title="No projects yet"
              description="Create your first project and start building with autonomous AI agents."
              icon={FolderKanban}
              actionLabel="Load Demo Projects"
              onAction={simulateRequest}
            />
          )}

          {view === 'error' && (
            <ErrorState
              title="Connection failed"
              description="This is a simulated backend connection error. Click below to test recovery."
              onRetry={simulateRequest}
            />
          )}

          {view === 'success' && (
            <div>

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                <div>
                  <h3 className="text-lg font-semibold">
                    Workspace Overview
                  </h3>

                  <p className="mt-1 text-sm text-nexus-muted">
                    Illustrative dashboard metrics.
                  </p>
                </div>

                <Badge variant="success" dot>
                  Demo loaded
                </Badge>

              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                <MetricCard
                  title="Total Projects"
                  value="04"
                  icon={FolderKanban}
                  description="2 in progress"
                />

                <MetricCard
                  title="AI Agents"
                  value="06"
                  icon={Bot}
                  description="Planned agent roles"
                />

                <MetricCard
                  title="Tasks Executed"
                  value="128"
                  icon={Activity}
                  description="Sample execution data"
                />

                <MetricCard
                  title="Success Rate"
                  value="98%"
                  icon={ChartNoAxesCombined}
                  description="Illustrative performance"
                />

              </div>

            </div>
          )}

        </Card>

        <footer className="mt-12 border-t border-nexus-border pt-6 text-center text-xs text-nexus-muted">

          <p>
            {APP_CONFIG.name} · Version {APP_CONFIG.version}
          </p>

          <p className="mt-2">
            Developed by {APP_CONFIG.developer}
          </p>

          <p className="mt-1">
            {APP_CONFIG.copyright}
          </p>

        </footer>

      </div>

    </main>
  )
}

export default App
