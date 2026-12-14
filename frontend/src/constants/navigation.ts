
/**
 * NEXUS AI - Navigation Configuration
 * Developed by Niranjan Babu.
 */

import {
  LayoutDashboard,
  FolderKanban,
  Bot,
  Workflow,
  Database,
  Code2,
  ChartNoAxesCombined,
  Settings,
  type LucideIcon,
} from 'lucide-react'

export interface NavigationItem {
  label: string
  path: string
  icon: LucideIcon
  description: string
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    label: 'Command Centre',
    path: '/',
    icon: LayoutDashboard,
    description: 'Monitor your autonomous engineering workspace.',
  },
  {
    label: 'Project Builder',
    path: '/projects',
    icon: FolderKanban,
    description: 'Create and manage AI-powered software projects.',
  },
  {
    label: 'AI Agents',
    path: '/agents',
    icon: Bot,
    description: 'Monitor specialised AI agents and model providers.',
  },
  {
    label: 'Workflow Studio',
    path: '/workflows',
    icon: Workflow,
    description: 'Visualise and manage agent execution workflows.',
  },
  {
    label: 'Data Intelligence',
    path: '/intelligence',
    icon: Database,
    description: 'Manage datasets, databases and knowledge sources.',
  },
  {
    label: 'Code Studio',
    path: '/editor',
    icon: Code2,
    description: 'Explore, edit and review AI-generated source code.',
  },
  {
    label: 'Analytics',
    path: '/analytics',
    icon: ChartNoAxesCombined,
    description: 'Analyse execution performance, costs and model usage.',
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    description: 'Configure your workspace and application preferences.',
  },
]
