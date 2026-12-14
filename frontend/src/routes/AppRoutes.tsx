
/**
 * NEXUS AI - Application Routes
 * Developed by Niranjan Babu.
 */

import { Routes, Route } from 'react-router-dom'

import { DashboardPage } from '../features/dashboard/DashboardPage'
import { ProjectsPage } from '../features/projects/ProjectsPage'
import { AgentsPage } from '../features/agents/AgentsPage'
import { WorkflowsPage } from '../features/workflows/WorkflowsPage'
import { IntelligencePage } from '../features/intelligence/IntelligencePage'
import { EditorPage } from '../features/editor/EditorPage'
import { AnalyticsPage } from '../features/analytics/AnalyticsPage'
import { SettingsPage } from '../features/settings/SettingsPage'

import { NotFoundPage } from '../components/common/NotFoundPage'

export function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<DashboardPage />} />

      <Route path="/projects" element={<ProjectsPage />} />

      <Route path="/agents" element={<AgentsPage />} />

      <Route path="/workflows" element={<WorkflowsPage />} />

      <Route path="/intelligence" element={<IntelligencePage />} />

      <Route path="/editor" element={<EditorPage />} />

      <Route path="/analytics" element={<AnalyticsPage />} />

      <Route path="/settings" element={<SettingsPage />} />

      <Route path="*" element={<NotFoundPage />} />

    </Routes>
  )
}
