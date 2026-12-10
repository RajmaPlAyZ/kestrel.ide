import { Button } from "@/components/ui/button"
import { ArrowDown, ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section id="download" className="border-t border-border/50 bg-card/30 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-hover-lift className="mx-auto max-w-2xl rounded-2xl border border-border/70 bg-background/70 px-6 py-10 text-center sm:px-12 sm:py-14">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Kestrel · v0.4 Native Preview</p>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">Run your workspace natively.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">A Rust + Iced workspace for editing code, coordinating agents, connecting MCP tools and skills, and running embedded terminals.</p>
          <p id="download-status" className="mt-5 text-sm leading-relaxed text-muted-foreground">The native preview download link has not been provided yet.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" disabled aria-describedby="download-status">Download Native Preview <ArrowDown data-icon="inline-end" /></Button>
            <Button asChild size="lg" variant="outline"><a href="#architecture">Explore Architecture <ArrowRight data-icon="inline-end" /></a></Button>
          </div>
        </div>
      </div>
    </section>
  )
}
