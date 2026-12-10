"use client"

import { useState } from "react"
import { Blocks, Check, Cpu, FileCode2, Terminal } from "lucide-react"

const modules = [
  { id: "runtime", label: "Runtime", icon: Cpu, file: "src/runtime.rs", lines: ["pub struct AgentRuntime {", "  sessions: Vec<AgentSession>,", "  inventory: RuntimeInventory,", "  mcp: McpRegistry,", "}", "", "impl AgentRuntime {", "  pub fn poll_inventory(&mut self) -> Task<Message> {", "    // monitor live agent sessions", "  }", "}"] },
  { id: "ui", label: "Interface", icon: Blocks, file: "src/workspace.rs", lines: ["pub fn view(&self) -> Element<Message> {", "  row![", "    self.project_explorer(),", "    self.editor_tabs(),", "    self.agent_runtime(),", "  ]", "  .spacing(1)", "  .into()", "}"] },
  { id: "editor", label: "Editor", icon: FileCode2, file: "src/editor.rs", lines: ["pub struct EditorState {", "  tabs: Vec<EditorTab>,", "  active: TabId,", "  diagnostics: Vec<Diagnostic>,", "  undo: UndoHistory,", "}", "", "// disk watcher · conflict-aware reload", "const FILE_POLL_INTERVAL: Duration =", "  Duration::from_millis(300);"] },
  { id: "terminal", label: "Terminal", icon: Terminal, file: "src/terminal.rs", lines: ["pub struct TerminalPane {", "  session: PtySession,", "  shell: ShellKind,", "  layout: TerminalLayout,", "}", "", "// Native PTY surface powered by iced_term", "impl TerminalPane {", "  pub fn spawn(&mut self) -> Task<Message> {", "    self.session.start()", "  }", "}"] },
] as const

export function CodeSection() {
  const [active, setActive] = useState<(typeof modules)[number]["id"]>("runtime")
  const module = modules.find((item) => item.id === active) ?? modules[0]

  return (
    <section id="native-stack" className="border-y border-border/40 bg-card/20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent"><Blocks className="size-4" /><span className="font-mono uppercase tracking-wider">A native stack</span></div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">Rust runs the whole workspace.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Explore the pieces behind Kestrel’s native interface. Select a module to see how the workspace is composed.</p>
        </div>
        <div data-hover-lift className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-xl border border-border/70 bg-background/70">
          <div className="flex flex-wrap items-center gap-1 border-b border-border/70 p-2" role="tablist" aria-label="Native application modules">
            {modules.map(({ id, label, icon: Icon }) => <button key={id} role="tab" aria-selected={active === id} onClick={() => setActive(id)} className={`flex items-center gap-2 rounded-md px-3 py-2 font-mono text-xs transition-colors ${active === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}><Icon className="size-3.5" />{label}</button>)}
          </div>
          <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3 font-mono text-[11px] text-muted-foreground"><FileCode2 className="size-3.5 text-primary" />{module.file}<span className="ml-auto flex items-center gap-1.5"><Check className="size-3.5 text-primary" /> native module</span></div>
          <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-6 text-foreground sm:p-6 sm:text-xs" role="tabpanel" aria-label={`${module.label} source preview`}><code>{module.lines.map((line, index) => <span key={`${module.id}-${index}`} className="block"><span className="mr-5 inline-block w-4 select-none text-right text-muted-foreground/50">{index + 1}</span><span className={line.startsWith("//") ? "text-muted-foreground" : line.includes("pub ") || line.includes("impl ") || line.includes("const ") ? "text-primary" : "text-foreground/90"}>{line || " "}</span></span>)}</code></pre>
        </div>
        <p className="mx-auto mt-4 max-w-4xl text-right font-mono text-[10px] text-muted-foreground">Illustrative module view · Rust + Iced</p>
      </div>
    </section>
  )
}
