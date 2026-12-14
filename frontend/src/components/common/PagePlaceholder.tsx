
/**
 * NEXUS AI - Page Placeholder
 * Developed by Niranjan Babu.
 */

import {
  Construction,
  type LucideIcon,
} from 'lucide-react'

import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

interface PagePlaceholderProps {
  title: string
  description: string
  icon: LucideIcon
  features: string[]
}

export function PagePlaceholder({
  title,
  description,
  icon: Icon,
  features,
}: PagePlaceholderProps) {
  return (
    <section className="space-y-6">

      <header>

        <div className="mb-4 flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-nexus-lg bg-nexus-primary/10">

            <Icon
              size={24}
              className="text-nexus-accent"
            />

          </div>

          <Badge variant="warning" dot>
            In Development
          </Badge>

        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          {title}
        </h1>

        <p className="mt-2 text-sm text-nexus-muted">
          {description}
        </p>

      </header>

      <Card className="p-8">

        <div className="flex flex-col items-center py-10 text-center">

          <Construction
            size={40}
            className="mb-4 text-nexus-accent"
          />

          <h2 className="text-lg font-semibold">
            Module Under Development
          </h2>

          <p className="mt-2 max-w-md text-sm text-nexus-muted">
            This workspace will be implemented in an
            upcoming development module.
          </p>

        </div>

        <div className="border-t border-nexus-border pt-6">

          <h3 className="mb-4 text-sm font-semibold">
            Planned Capabilities
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">

            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-nexus-md border border-nexus-border p-4"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-nexus-primary" />

                <span className="text-sm text-nexus-muted">
                  {feature}
                </span>
              </div>
            ))}

          </div>

        </div>

      </Card>

    </section>
  )
}
