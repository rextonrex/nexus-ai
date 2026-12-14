
import { LayoutDashboard } from 'lucide-react'
import { PagePlaceholder } from '../../components/common/PagePlaceholder'

export function DashboardPage() {
  return (
    <PagePlaceholder
      title="Command Centre"
      description="Your autonomous engineering workspace."
      icon={LayoutDashboard}
      features={[
        'Project overview',
        'Agent execution monitoring',
        'Performance metrics',
        'Recent activity',
        'Model provider status',
        'Quick project creation',
      ]}
    />
  )
}
