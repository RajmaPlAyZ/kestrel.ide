import { Cpu, Gauge, MemoryStick, MonitorX, Workflow } from "lucide-react"

const comparisons = [
  { icon: MonitorX, label: "Runtime shell", before: "Tauri · embedded WebView", after: "Pure Rust + Iced" },
  { icon: Gauge, label: "Rendering", before: "Browser compositor", after: "GPU accelerated with wgpu · 60+ FPS" },
  { icon: Cpu, label: "Workspace UI", before: "Web-based application layer", after: "Native editor, file tree, and panels" },
  { icon: Workflow, label: "Terminal", before: "WebView-hosted terminal", after: "Native PTY with iced_term" },
]

export function EnterpriseSection() {
  return (
    <section id="architecture" className="border-t border-border/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-accent"><MemoryStick className="size-4" /><span className="font-mono uppercase tracking-wider">Why Native Iced</span></div>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">From WebView shell to native workspace.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Kestrel moved from Tauri to a pure Rust + Iced application. The interface, editor, project tree, and embedded terminal run as native components—not inside Chromium.</p>
        </div>
        <div data-hover-lift className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-xl border border-border/70 bg-card/40">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-border/70 bg-background/50 px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:px-6"><span>Then · Tauri</span><span aria-hidden="true">→</span><span>Now · Native</span></div>
          <div className="divide-y divide-border/60">
            {comparisons.map(({ icon: Icon, label, before, after }) => <div key={label} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-4 sm:px-6"><div className="flex items-start gap-2.5"><Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" /><div><p className="text-[10px] font-medium text-muted-foreground sm:text-xs">{label}</p><p className="mt-1 text-xs text-muted-foreground sm:text-sm">{before}</p></div></div><span aria-hidden="true" className="font-mono text-muted-foreground">→</span><p className="text-xs font-medium leading-relaxed text-foreground sm:text-sm">{after}</p></div>)}
          </div>
        </div>
        <div className="mx-auto mt-6 flex max-w-4xl flex-col gap-3 rounded-xl border border-border/70 bg-card/30 p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6"><div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary"><Cpu className="size-5 text-primary" /></div><p className="text-sm leading-relaxed text-muted-foreground">Native execution brings instant startup and a lower memory footprint by removing the bundled browser engine. <span className="text-foreground">Everything from editor to PTY stays in Rust.</span></p></div>
      </div>
    </section>
  )
}
