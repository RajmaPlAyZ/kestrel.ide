import Link from "next/link"

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Keyboard workflow", href: "#developer-experience" },
  { label: "Native stack", href: "#native-stack" },
  { label: "Architecture", href: "#architecture" },
  { label: "Get the preview", href: "#download" },
]

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="max-w-md">
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Kestrel home"><span className="flex size-8 items-center justify-center rounded-md bg-primary font-mono text-sm font-bold text-primary-foreground">K</span><span className="font-mono text-base font-semibold tracking-tight">Kestrel</span></Link>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A native Rust + Iced workspace for agentic engineering. v0.4 Native Preview.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">{footerLinks.map(({ label, href }) => <a key={href} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{label}</a>)}</nav>
        <p className="text-xs text-muted-foreground md:text-right">© {new Date().getFullYear()} Kestrel</p>
      </div>
    </footer>
  )
}
