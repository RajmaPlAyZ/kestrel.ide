import { Bot, Boxes, Code2, GitBranch, RefreshCw, Terminal } from "lucide-react"

const features = [
  { icon: Bot, title: "Multi-agent orchestration runtime", description: "Launch, split, focus, and monitor live agent sessions with runtime inventory polling. Send an editor selection to the active agent with Ctrl+Alt+H." },
  { icon: Boxes, title: "Skills & MCP integration", description: "Extend agents with modular skills, external Model Context Protocol servers, and configurable workflows from your workspace." },
  { icon: RefreshCw, title: "Live file reload & conflict detection", description: "A 300ms disk watcher reloads edits from agents and CLI tools, with conflict handling when local unsaved changes exist." },
  { icon: Code2, title: "Full native code editor", description: "Multi-tab editing, undo/redo, Ctrl+F find, line and column navigation, ESLint diagnostics, and a dedicated Problems drawer." },
  { icon: Terminal, title: "Embedded native terminal", description: "Run PowerShell and agent shells inside the UI. Switch Split, Agents, Editor, and Terminal layouts with Ctrl+1 through Ctrl+4." },
  { icon: GitBranch, title: "Project & Git workflows", description: "Open recent projects, clone repositories from the welcome screen, manage files with shortcuts, and follow live project-tree changes." },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent"><span className="size-1.5 rounded-full bg-primary" /><span className="font-mono uppercase tracking-wider">Six native tools. One workspace.</span></div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">Engineering work stays in flow.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Code, agents, tools, and terminals share the same native project context—without a browser shell between them.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => <article key={title} className="group rounded-xl border border-border/70 bg-card/50 p-5 transition-colors hover:border-primary/40 hover:bg-card sm:p-6"><div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary"><Icon className="size-5" /></div><h3 className="mt-4 font-mono text-sm font-semibold leading-relaxed text-foreground">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}
        </div>
      </div>
    </section>
  )
}
