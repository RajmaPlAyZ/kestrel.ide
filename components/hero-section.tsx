"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUpRight, Bot, ChevronDown, Circle, Code2, Columns2, FileCode2, Folder, Home, PanelLeft, Plus, Search, Terminal, X } from "lucide-react"

const modes = ["Split", "Agents", "Code", "CLI"] as const
type Mode = (typeof modes)[number]

const codeLines = [
  '/// <reference types="vite/client" />',
  'import { describe, test, expect } from "vitest";',
  'import { convexTest } from "convex-test";',
  'import schema from "./schema";',
  'import { internal } from "./_generated/api";',
  'import * as functions from "./aggregator";',
  'import { digest, similarTitle } from "./aggregatorDedup";',
  'import vectors from "../aggregator/testdata/dedup.json";',
  'import type { Id } from "./_generated/dataModel";',
  "",
  'const modules = import.meta.glob("./**/*.ts");',
  'const base = { source: "greenhouse", source_job_id: "1" };',
  'const keys = { company: "example", title: "software engineer" };',
  "",
  'describe("aggregator persistence", () => {',
  '  test("stores normalized job listings", async () => {',
]

export function HeroSection() {
  const [mode, setMode] = useState<Mode>("Split")
  const [activeFile, setActiveFile] = useState("aggregator.test.ts")
  const [fileMenuOpen, setFileMenuOpen] = useState(false)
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

  const showRuntime = mode === "Split" || mode === "Agents"
  const showEditor = mode === "Split" || mode === "Code"
  const showCli = mode === "CLI"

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

      <div className="mx-auto mt-16 max-w-7xl overflow-hidden rounded-xl border border-border/80 bg-card/90 text-left shadow-2xl shadow-black/30 sm:mt-20">
        <div className="relative flex h-8 items-center gap-4 border-b border-border/50 bg-background/70 px-3 font-mono text-[10px] text-muted-foreground">
          <span className="flex items-center gap-2 font-semibold text-foreground"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Herzed_Logo_256.ico-31Xiu71LVDuZkZoTzBWr5cNQ4zIzEm.x-icon" alt="" className="size-4 rounded object-contain" />Kestrel</span>
          <div className="relative flex h-full items-center gap-4">
            <button type="button" className="h-full text-foreground" aria-expanded={fileMenuOpen} aria-haspopup="menu" onClick={() => setFileMenuOpen((open) => !open)}>File</button>
            <span>Edit</span><span>View</span><span>Help</span>
            {fileMenuOpen && <div role="menu" className="absolute left-0 top-full z-30 w-60 rounded-b-lg border border-border bg-card p-1.5 font-sans text-xs shadow-2xl">
              <button role="menuitem" className="w-full rounded px-2.5 py-2 text-left hover:bg-muted" onClick={() => setFileMenuOpen(false)}>Open project...</button>
              <button role="menuitem" className="w-full rounded px-2.5 py-2 text-left hover:bg-muted" onClick={() => setFileMenuOpen(false)}>Git clone...</button>
              <button role="menuitem" className="w-full rounded px-2.5 py-2 text-left hover:bg-muted" onClick={() => setFileMenuOpen(false)}>Delete previous versions...</button>
              <div className="my-1 border-t border-border" />
              <div className="px-2.5 py-2 text-muted-foreground">Open recent: Zalen</div>
            </div>}
          </div>
          <div className="ml-auto flex items-center gap-3"><span className="hidden sm:inline">−</span><span className="hidden sm:inline">□</span><span className="hidden sm:inline">×</span></div>
        </div>

        <div className="flex h-12 items-center justify-between border-b border-border/70 bg-background/45 px-3">
          <button type="button" className="flex h-full items-center gap-2 border-r border-border/70 pr-4 font-sans text-xs text-foreground"><Home className="size-4" />Home</button>
          <div className="flex h-full items-center gap-1 font-sans text-xs" role="tablist" aria-label="Workspace view">
            {modes.map((item) => {
              const Icon = item === "Split" ? Columns2 : item === "Agents" ? Bot : item === "Code" ? Code2 : Terminal
              return <button key={item} type="button" role="tab" aria-selected={mode === item} onClick={() => setMode(item)} className={`flex h-9 items-center gap-2 rounded-md px-2.5 transition-colors sm:px-3 ${mode === item ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"}`}><Icon className="size-3.5" /><span className="hidden sm:inline">{item}</span></button>
            })}
          </div>
          <span className="hidden font-sans text-xs text-muted-foreground sm:inline">Zalen</span>
        </div>

        <div className="flex h-10 items-center border-b border-border/70 bg-background/35 px-3">
          <div className="flex h-full items-center gap-2 border-b-2 border-primary px-2 font-mono text-xs text-foreground"><FileCode2 className="size-4 text-accent" />{activeFile}<X className="ml-1 size-3 text-muted-foreground" /></div>
        </div>

        <div className="grid min-h-[420px] grid-cols-1 md:grid-cols-[176px_minmax(0,1fr)] lg:grid-cols-[176px_minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <aside className="hidden overflow-hidden border-r border-border/70 bg-background/25 p-2.5 md:block">
            <div className="mb-3 flex items-center justify-between px-1.5 font-mono text-[10px] text-muted-foreground"><span>spaces</span><PanelLeft className="size-3.5" /></div>
            <div className="mb-2 flex items-center gap-2 rounded px-1.5 py-1 text-xs text-foreground"><ChevronDown className="size-3" /><Folder className="size-3.5 text-accent" />Zalen</div>
            <div className="space-y-0.5 font-mono text-[10px] text-muted-foreground">
              {[".agents", ".claude", ".git", "aggregator", "app", "Archify-Flowcharts", "build-vs", "components"].map((folder) => <div key={folder} className="flex items-center gap-2 truncate rounded px-1.5 py-1"><span className="text-muted-foreground/60">›</span><Folder className="size-3.5 shrink-0 text-accent" /><span className="truncate">{folder}</span></div>)}
              <div className="flex items-center gap-2 rounded px-1.5 py-1 text-foreground"><ChevronDown className="size-3" /><Folder className="size-3.5 shrink-0 text-accent" />convex</div>
              <div className="ml-3 border-l border-border/70 pl-2">
                {["aggregator.test.ts", "aggregator.ts", "aggregatorBranding.ts", "aggregatorDedup.ts", "aggregatorImport.test.ts", "aggregatorImport.ts"].map((file) => <button key={file} type="button" onClick={() => setActiveFile(file)} className={`flex w-full items-center gap-1.5 truncate rounded px-1.5 py-1.5 text-left ${activeFile === file ? "bg-primary/15 text-foreground" : "hover:bg-muted/60 hover:text-foreground"}`}><FileCode2 className="size-3 shrink-0 text-accent" /><span className="truncate">{file}</span></button>)}
              </div>
            </div>
          </aside>

          {showRuntime && <section className="flex min-h-[250px] min-w-0 flex-col border-b border-border/70 bg-background/35 md:col-start-2 lg:col-start-auto lg:border-b-0 lg:border-r" aria-label="Runtime panel">
            <div className="flex h-11 shrink-0 items-center justify-between border-b border-border/70 px-3">
              <div className="flex h-full items-center gap-2 border-b-2 border-primary px-1 font-sans text-xs text-foreground"><Terminal className="size-4" />Runtime<button type="button" aria-label="Add runtime tab" className="ml-1 rounded p-1 text-muted-foreground hover:bg-muted"><Plus className="size-4" /></button></div>
              <span className="flex items-center gap-2 font-sans text-[10px] text-foreground"><span className="size-2 rounded-full bg-primary" />Connected</span>
            </div>
            <div className="flex items-center gap-2 border-b border-border/60 px-3 py-2 font-mono text-[10px] text-muted-foreground"><span className="rounded bg-primary/15 px-2 py-1 text-foreground">1</span><Plus className="size-3.5" /></div>
            {mode === "Agents" ? <div className="flex flex-1 flex-col gap-3 p-4 font-mono text-xs"><p className="text-muted-foreground">agents</p><div className="rounded border border-border/70 p-3"><span className="text-foreground">planner</span><span className="ml-3 text-primary">running</span><p className="mt-2 text-muted-foreground">Mapping the workspace architecture...</p></div><div className="rounded border border-border/70 p-3 text-muted-foreground">refactor <span className="ml-3">waiting</span></div></div> : <div className="flex flex-1 items-start gap-1 overflow-hidden p-3 font-mono text-[10px] text-foreground sm:p-4 sm:text-xs"><span className="shrink-0 text-muted-foreground">PS</span><span className="truncate">C:\Users\Aryan Kaul\Desktop\Zalen&gt;</span><span className="mt-0.5 inline-block h-4 w-2 shrink-0 animate-pulse bg-foreground" aria-hidden="true" /></div>}
            <div className="flex h-10 shrink-0 items-center gap-5 border-t border-border/70 px-3 font-mono text-[10px] text-muted-foreground"><span>new</span><span>menu</span><span className="ml-auto">agents</span><span>grouped</span></div>
          </section>}

          {showEditor && <section className="flex min-h-[300px] min-w-0 flex-col bg-background/20 md:col-start-2 lg:col-start-auto" aria-label="Code editor">
            <div className="flex h-11 shrink-0 items-center justify-between border-b border-border/70 px-3">
              <div className="flex min-w-0 items-center gap-2 font-sans text-xs text-foreground"><Code2 className="size-4 shrink-0" /><span className="shrink-0 font-semibold">Code Editor</span><span className="truncate text-muted-foreground">{activeFile}</span></div>
              <Search className="size-4 shrink-0 text-muted-foreground" />
            </div>
            <div className="flex min-h-0 flex-1 overflow-auto p-3 font-mono text-[9px] leading-[1.8] text-foreground sm:p-4 sm:text-[10px]">
              <div className="mr-3 shrink-0 select-none text-right text-muted-foreground/70">{codeLines.map((_, index) => <div key={index}>{index + 1}</div>)}</div>
              <code className="min-w-0 whitespace-pre">{codeLines.map((line, index) => <div key={index} className={line.startsWith("import") || line.startsWith("const") || line.startsWith("describe") || line.startsWith("test") ? "text-accent" : line.startsWith("///") ? "text-muted-foreground" : "text-foreground/90"}>{line || " "}</div>)}</code>
            </div>
            <div className="flex h-8 shrink-0 items-center gap-4 border-t border-border/70 px-3 font-mono text-[9px] text-muted-foreground"><span>Ln 1, Col 1</span><span>UTF-8</span><span className="ml-auto">TypeScript</span></div>
          </section>}

          {showCli && <section className="flex min-h-[360px] min-w-0 flex-col bg-background/35 md:col-start-2 md:row-start-1 lg:col-span-2 lg:col-start-2" aria-label="CLI terminal">
            <div className="flex h-11 items-center gap-2 border-b border-border/70 px-3 font-sans text-xs"><Terminal className="size-4" />CLI<span className="ml-auto flex items-center gap-2 text-[10px] text-foreground"><span className="size-2 rounded-full bg-primary" />Connected</span></div>
            <div className="flex flex-1 items-start gap-2 p-4 font-mono text-xs"><span className="text-muted-foreground">PS</span><span>C:\Users\Aryan Kaul\Desktop\Zalen&gt;</span><span className="inline-block h-4 w-2 animate-pulse bg-foreground" aria-hidden="true" /></div>
          </section>}
        </div>
      </div>
      <div className="mx-auto mt-2 flex max-w-7xl items-center justify-between px-2 font-mono text-[10px] text-muted-foreground"><span>Ln 1, Col 1</span><span>UTF-8</span><span>TypeScript</span></div>
    </section>
  )
}
