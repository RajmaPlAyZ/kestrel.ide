"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUpRight, Bot, Check, ChevronDown, Circle, Code2, Command, FileCode2, Folder, GitBranch, PanelLeft, Play, Plus, Terminal, X } from "lucide-react"

const modes = ["Split", "Agents", "Editor", "Terminal"] as const
type Mode = (typeof modes)[number]

const agentMessages = [
  { name: "planner", status: "running", text: "Mapping the workspace architecture…" },
  { name: "refactor", status: "waiting", text: "Ready to apply the editor selection" },
]

export function HeroSection() {
  const [mode, setMode] = useState<Mode>("Split")
  const [activeFile, setActiveFile] = useState("main.rs")
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return

    let frame = 0
    let animationFrame = 0
    let width = 0
    let height = 0
    const gridSize = 64
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dots = Array.from({ length: 22 }, (_, index) => ({
      x: (index * 137) % 1200,
      y: (index * 83) % 760,
      phase: index * 0.73,
      speed: 0.00035 + (index % 5) * 0.00008,
    }))

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = bounds.width
      height = bounds.height
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const animate = (time: number) => {
      if (!reducedMotion) animationFrame = window.requestAnimationFrame(animate)
      if (time - frame < 32) return
      frame = time
      context.clearRect(0, 0, width, height)
      dots.forEach((dot) => {
        const x = ((dot.x + time * dot.speed * 64) % (width + gridSize))
        const y = Math.round(dot.y / gridSize) * gridSize
        const alpha = 0.18 + (Math.sin(time * 0.001 + dot.phase) + 1) * 0.16
        context.beginPath()
        context.moveTo(x - 26, y)
        context.lineTo(x, y)
        context.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.8})`
        context.lineWidth = 1.6
        context.stroke()
        context.beginPath()
        context.arc(x, y, 2, 0, Math.PI * 2)
        context.fillStyle = `rgba(255, 255, 255, ${alpha})`
        context.fill()
      })
    }

    resize()
    window.addEventListener("resize", resize)
    animationFrame = window.requestAnimationFrame(animate)
    return () => {
      window.removeEventListener("resize", resize)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (!event.ctrlKey || event.altKey) return
      const index = Number(event.key) - 1
      if (index >= 0 && index < modes.length) setMode(modes[index])
    }
    window.addEventListener("keydown", handleShortcut)
    return () => window.removeEventListener("keydown", handleShortcut)
  }, [])

  const showAgents = mode === "Split" || mode === "Agents"
  const showEditor = mode === "Split" || mode === "Editor"
  const showTerminal = mode === "Split" || mode === "Terminal"

  return (
    <section className="relative isolate overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36 lg:px-8">
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-glow absolute inset-x-0 top-0 -z-10 mx-auto h-[38rem] max-w-5xl" aria-hidden="true" />
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-80" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-2 font-mono text-xs text-muted-foreground shadow-sm">
          <span className="size-1.5 rounded-full bg-primary" />
          v0.4 Native Preview <span className="text-border">•</span> Powered by Rust &amp; Iced
        </div>
        <h1 className="max-w-5xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          <span className="bg-gradient-to-r from-[#ffefba] to-foreground bg-clip-text text-transparent">Pure Native Speed.</span><br className="hidden sm:block" /> <span className="bg-gradient-to-r from-[#e44d26] to-[#f16529] bg-clip-text text-transparent">Zero WebView Overhead.</span>
        </h1>
        <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Migrated from Tauri to a pure native Rust + Iced GPU-accelerated architecture. Edit code with live disk reload, orchestrate autonomous AI agents, connect MCP tools &amp; skills, and run embedded terminals in one unified workspace.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a href="#download" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            Download Native Preview <ArrowDown size={16} />
          </a>
          <a href="#architecture" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-card/40 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card">
            Explore Architecture <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl overflow-hidden rounded-xl border border-border/80 bg-card/80 text-left shadow-2xl shadow-black/20 sm:mt-20">
        <div className="flex h-10 items-center gap-5 border-b border-border/50 bg-background/60 px-4 font-mono text-[11px] text-muted-foreground">
          <span className="flex items-center gap-2 font-semibold text-foreground"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Herzed_Logo_256.ico-31Xiu71LVDuZkZoTzBWr5cNQ4zIzEm.x-icon" alt="" className="size-4 rounded object-contain" />Kestrel</span><span>File</span><span>Edit</span><span>View</span><span>Help</span><span className="ml-auto hidden sm:inline">Zalen</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 px-4 py-3">
          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5" aria-label="Window controls"><Circle className="size-2.5 fill-current" /><Circle className="size-2.5 fill-current opacity-50" /><Circle className="size-2.5 fill-current opacity-25" /></div>
            <span className="text-foreground">kestrel</span><span>/</span><span>workspace</span>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border/70 bg-background/70 p-1" aria-label="Workspace layout">
            {modes.map((item, index) => (
              <button key={item} onClick={() => setMode(item)} aria-pressed={mode === item} className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] transition-colors sm:px-3 ${mode === item ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                <span className="hidden sm:inline">{item}</span><span className="sm:hidden">{index + 1}</span>
              </button>
            ))}
          </div>
          <div className="hidden items-center gap-2 font-mono text-[11px] text-muted-foreground md:flex"><GitBranch className="size-3.5" /> main <span className="text-border">·</span> Rust</div>
        </div>

        <div className="flex min-h-[370px] sm:min-h-[430px]">
          <aside className="hidden w-52 shrink-0 border-r border-border/70 p-3 sm:block">
            <div className="mb-3 flex items-center justify-between px-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"><span>Explorer</span><PanelLeft className="size-3.5" /></div>
            <div className="flex items-center gap-2 rounded px-2 py-1.5 text-xs text-foreground"><ChevronDown className="size-3" /><Folder className="size-3.5 text-primary" /> kestrel-app</div>
            <div className="ml-3 mt-1 border-l border-border/70 pl-2">
              {["src", "main.rs", "workspace.rs", "Cargo.toml"].map((file) => <button key={file} onClick={() => setActiveFile(file)} className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left font-mono text-[11px] ${activeFile === file ? "bg-primary/10 text-foreground" : "text-muted-foreground hover:text-foreground"}`}><FileCode2 className="size-3.5" />{file}</button>)}
            </div>
            <div className="mt-6 flex items-center gap-2 px-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"><ChevronDown className="size-3" /> Problems <span className="ml-auto rounded bg-background px-1.5 py-0.5">2</span></div>
            <div className="mt-2 space-y-2 px-2 text-[10px] leading-relaxed text-muted-foreground"><p><span className="text-primary">●</span> workspace.rs · line 42<br />unused import: `PathBuf`</p><p><span className="text-primary">●</span> main.rs · line 18<br />clippy: simplify this match</p></div>
          </aside>

          {showEditor && <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-10 items-center border-b border-border/70 bg-background/40 px-3">
              <div className="flex h-full items-center gap-2 border-r border-border/70 px-2 font-mono text-[11px] text-foreground"><Code2 className="size-3.5 text-primary" />{activeFile}<X className="ml-2 size-3 text-muted-foreground" /></div>
              <button onClick={() => setActiveFile("workspace.rs")} className="ml-auto hidden items-center gap-1 rounded px-2 py-1 font-mono text-[10px] text-muted-foreground hover:bg-muted sm:flex"><Plus className="size-3" /> new tab</button>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden p-3 font-mono text-[10px] leading-[1.9] sm:p-5 sm:text-xs">
              <div className="grid grid-cols-[22px_1fr] gap-x-3 text-muted-foreground/60">
                <span className="text-right">1</span><span className="text-primary">use iced::&#123; Element, Task &#125;;</span>
                <span className="text-right">2</span><span className="text-primary">use kestrel::workspace::Workspace;</span>
                <span className="text-right">3</span><span />
                <span className="text-right">4</span><span><span className="text-primary">fn</span> <span className="text-foreground">main</span>() -&gt; iced::Result &#123;</span>
                <span className="text-right">5</span><span className="pl-4">Workspace::application()</span>
                <span className="text-right">6</span><span className="pl-8">.title(<span className="text-primary">"Kestrel"</span>)</span>
                <span className="text-right">7</span><span className="pl-8">.run()</span>
                <span className="text-right">8</span><span>&#125;</span>
                <span className="text-right">9</span><span />
                <span className="text-right">10</span><span className="text-primary">// native UI · native tools · one workspace</span>
                <span className="text-right">11</span><span className="text-foreground"><span className="text-primary">pub</span> struct AgentRuntime &#123;</span>
                <span className="text-right">12</span><span className="pl-4">sessions: Vec&lt;AgentSession&gt;,</span>
                <span className="text-right">13</span><span className="text-foreground">&#125;</span>
              </div>
            </div>
          </div>}

          {showAgents && <aside className="hidden w-[250px] shrink-0 flex-col border-l border-border/70 bg-background/30 lg:flex">
            <div className="flex h-10 items-center justify-between border-b border-border/70 px-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"><span className="flex items-center gap-2"><Bot className="size-3.5 text-primary" /> Agent Runtime</span><Plus className="size-3.5" /></div>
            <div className="flex flex-1 flex-col gap-3 p-3">{agentMessages.map((agent) => <div key={agent.name} className="rounded-lg border border-border/70 bg-card p-3"><div className="mb-2 flex items-center justify-between font-mono text-[11px] text-foreground"><span>{agent.name}</span><span className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><span className={`size-1.5 rounded-full ${agent.status === "running" ? "bg-primary" : "bg-muted-foreground"}`} />{agent.status}</span></div><p className="text-[10px] leading-relaxed text-muted-foreground">{agent.text}</p></div>)}<div className="mt-auto rounded-lg border border-dashed border-border/70 p-3 font-mono text-[10px] text-muted-foreground"><Command className="mb-2 size-3.5" />Ctrl+Alt+H <span className="block pt-1">send selection to agent</span></div></div>
          </aside>}
        </div>

        {showTerminal && <div className="border-t border-border/70 bg-background/55">
          <div className="flex items-center justify-between border-b border-border/50 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"><span className="flex items-center gap-2"><Terminal className="size-3.5" /> PowerShell · agent shell</span><div className="flex items-center gap-3"><Play className="size-3" /><X className="size-3" /></div></div>
          <div className="space-y-1 px-4 py-3 font-mono text-[10px] leading-relaxed sm:text-[11px]"><p className="text-muted-foreground"><span className="text-primary">PS</span> C:\projects\kestrel &gt; cargo check</p><p className="text-muted-foreground">Checking kestrel-workspace v0.4.0</p><p className="flex items-center gap-2 text-foreground"><Check className="size-3 text-primary" /> Finished dev profile · 0.42s</p></div>
        </div>}
      </div>
      <div className="mx-auto mt-4 flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[10px] text-muted-foreground sm:text-[11px]"><span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-primary" /> native Rust + Iced</span><span>GPU accelerated · wgpu</span><span>300ms file watch</span><span className="hidden sm:inline">Ctrl+1–4 layouts</span></div>
    </section>
  )
}
