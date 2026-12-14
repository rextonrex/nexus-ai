
import { Bot } from 'lucide-react'
import { PagePlaceholder } from '../../components/common/PagePlaceholder'

export function AgentsPage() {
  return (
    <PagePlaceholder
      title="AI Agents"
      description="Manage your specialised autonomous engineering agents."
      icon={Bot}
      features={[
        'Supervisor Agent',
        'Data Engineering Agent',
        'Backend Engineering Agent',
        'Frontend Engineering Agent',
        'Quality Assurance Agent',
        'DevOps Agent',
      ]}
    />
  )
}
