
import {
  BrainCircuit,
  Code2,
  Database,
  Workflow,
  CheckCircle2,
} from 'lucide-react'

import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'

const features = [
  {
    title: 'Multi-Model Intelligence',
    description: 'GPT, Claude and Gemini integration.',
    icon: BrainCircuit,
  },
  {
    title: 'Autonomous Engineering',
    description: 'AI-powered software development.',
    icon: Code2,
  },
  {
    title: 'Data Intelligence',
    description: 'Advanced analytics and data processing.',
    icon: Database,
  },
  {
    title: 'Agent Orchestration',
    description: 'Collaborative multi-agent workflows.',
    icon: Workflow,
  },
]

function App() {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-16">

        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10">
          <BrainCircuit
            size={42}
            className="text-violet-400"
          />
        </div>

        <div className="mb-5 flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-400">
          <CheckCircle2 size={14} />
          Frontend Foundation Ready
        </div>

        <h1 className="text-center text-5xl font-bold tracking-tight md:text-7xl">
          NEXUS <span className="text-violet-400">AI</span>
        </h1>

        <p className="mt-5 max-w-2xl text-center text-lg leading-relaxed text-zinc-400">
          Multi-Model Autonomous Software Engineering
          &amp; Data Intelligence Platform
        </p>

        <div className="mt-14 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-violet-500/50"
              >
                <Icon
                  size={26}
                  className="mb-5 text-violet-400"
                />

                <h2 className="mb-2 text-sm font-semibold">
                  {feature.title}
                </h2>

                <p className="text-sm leading-relaxed text-zinc-500">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        <footer className="mt-16 text-center text-xs leading-relaxed text-zinc-600">
          <p>NEXUS AI · Version 0.1.0</p>
          <p className="mt-2">
            Developed by Niranjan Babu
          </p>
          <p className="mt-1">
            © 2026 NEXUS AI. All rights reserved.
          </p>
        </footer>

      </div>
    </main>
  )
}

export default App
