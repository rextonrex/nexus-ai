
import { Settings } from 'lucide-react'
import { PagePlaceholder } from '../../components/common/PagePlaceholder'

export function SettingsPage() {
  return (
    <PagePlaceholder
      title="Settings"
      description="Manage your NEXUS AI workspace configuration."
      icon={Settings}
      features={[
        'Workspace preferences',
        'Model provider configuration',
        'Agent execution limits',
        'Security preferences',
        'Integration status',
        'Application information',
      ]}
    />
  )
}
