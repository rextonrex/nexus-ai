
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, FileQuestion } from 'lucide-react'
import { Button } from '../ui/Button'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-96 flex-col items-center justify-center gap-4 px-6 text-center">

      <FileQuestion
        size={48}
        className="text-nexus-accent"
      />

      <p className="text-6xl font-bold tracking-tight">
        404
      </p>

      <h1 className="text-xl font-semibold">
        Page Not Found
      </h1>

      <p className="max-w-md text-sm text-nexus-muted">
        The requested workspace page does not exist.
      </p>

      <Button onClick={() => navigate('/')}>

        <ArrowLeft size={16} />

        Back to Command Centre

      </Button>

    </div>
  )
}
