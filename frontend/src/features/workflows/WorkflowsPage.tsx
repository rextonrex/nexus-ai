
import { Workflow } from 'lucide-react'
import { PagePlaceholder } from '../../components/common/PagePlaceholder'

export function WorkflowsPage() {
  return (
    <PagePlaceholder
      title="Workflow Studio"
      description="Visualise and orchestrate multi-agent execution workflows."
      icon={Workflow}
      features={[
        'Interactive workflow graphs',
        'Task dependency management',
        'Parallel agent execution',
        'Execution status monitoring',
        'Retry and recovery mechanisms',
        'Human-in-the-loop approvals',
      ]}
    />
  )
}
