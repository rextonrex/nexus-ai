
import { FolderKanban } from 'lucide-react'
import { PagePlaceholder } from '../../components/common/PagePlaceholder'

export function ProjectsPage() {
  return (
    <PagePlaceholder
      title="Project Builder"
      description="Transform natural language requirements into software projects."
      icon={FolderKanban}
      features={[
        'Natural language project requirements',
        'AI-generated project plans',
        'Project templates',
        'Task decomposition',
        'Project history',
        'Human approval checkpoints',
      ]}
    />
  )
}
