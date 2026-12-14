
import { Database } from 'lucide-react'
import { PagePlaceholder } from '../../components/common/PagePlaceholder'

export function IntelligencePage() {
  return (
    <PagePlaceholder
      title="Data Intelligence"
      description="Connect, explore and analyse enterprise data sources."
      icon={Database}
      features={[
        'Databricks integration',
        'PostgreSQL connectivity',
        'CSV and JSON ingestion',
        'Dataset exploration',
        'Vector knowledge storage',
        'Retrieval-Augmented Generation',
      ]}
    />
  )
}
