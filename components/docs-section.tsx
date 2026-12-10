import { ArrowRight, Bot, CheckCheck, FileCode2, RefreshCw } from "lucide-react"

const workflow = [
  { icon: FileCode2, title: "Select context", description: "Highlight the code or files that matter in the native editor." },
  { icon: Bot, title: "Dispatch to an agent", description: "Send the selection to a running session with Ctrl+Alt+H." },
  { icon: CheckCheck, title: "Review the change", description: "Keep the editor, agent runtime, and project context side by side." },
  { icon: RefreshCw, title: "See it reload", description: "The file watcher surfaces agent and CLI edits in the workspace." },
]

export function DocsSection() {
  return (
    <section id="agent-workflow" className="border-y border-border/40 bg-card/20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent"><Bot className="size-4" /><span className="font-mono uppercase tracking-wider">Agentic engineering</span></div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">From selection to synchronized workspace.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">A practical loop for working with agents, without losing sight of the code or the files they change.</p>
        </div>
        <ol className="mx-auto mt-12 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map(({ icon: Icon, title, description }, index) => <li key={title} className="relative rounded-xl border border-border/70 bg-background/70 p-5"><div className="flex items-center justify-between"><span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary"><Icon className="size-5" /></span>{index < workflow.length - 1 && <ArrowRight className="hidden size-4 text-muted-foreground lg:block" aria-hidden="true" />}</div><h3 className="mt-5 font-mono text-sm font-semibold text-foreground">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p></li>)}
        </ol>
      </div>
    </section>
  )
}
