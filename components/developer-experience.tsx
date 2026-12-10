import { AppWindow, Command, CornerDownLeft, FolderOpen, LayoutPanelLeft, Search, Save, Send, Sidebar } from "lucide-react"

const shortcuts = [
  { keys: ["Ctrl", "1–4"], icon: LayoutPanelLeft, label: "Switch layouts", detail: "Split / Agents / Editor / Terminal" },
  { keys: ["Ctrl", "Alt", "H"], icon: Send, label: "Dispatch selection", detail: "Send editor selection to active agent" },
  { keys: ["Ctrl", "B"], icon: Sidebar, label: "Project explorer", detail: "Toggle the file tree" },
  { keys: ["Ctrl", "F"], icon: Search, label: "Find in file", detail: "Search the active editor tab" },
  { keys: ["Ctrl", "S"], icon: Save, label: "Save changes", detail: "Write edits to disk" },
  { keys: ["Ctrl", "O"], icon: FolderOpen, label: "Open project", detail: "Jump into a workspace" },
]

export function DeveloperExperience() {
  return (
    <section id="developer-experience" className="border-y border-border/40 bg-card/30 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent"><AppWindow className="size-4" /><p className="font-mono font-medium uppercase tracking-wider">Keyboard-first workflow</p></div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">Keep your hands on the work.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Move through code, agents, files, and terminals without breaking your flow.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shortcuts.map(({ keys, icon: Icon, label, detail }) => (
            <div key={label} data-hover-lift className="flex items-start gap-4 rounded-xl border border-border/70 bg-background/60 p-4">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground"><Icon className="size-4" /></div>
              <div className="min-w-0 flex-1"><p className="text-sm font-medium text-foreground">{label}</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{detail}</p><div className="mt-3 flex gap-1.5">{keys.map((key) => <kbd key={key} className="rounded border border-border bg-card px-1.5 py-1 font-mono text-[10px] text-muted-foreground">{key}</kbd>)}</div></div>
            </div>
          ))}
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 font-mono text-[11px] text-muted-foreground"><Command className="size-3.5" /> Shortcut-first by design <CornerDownLeft className="size-3.5" /></p>
      </div>
    </section>
  )
}
