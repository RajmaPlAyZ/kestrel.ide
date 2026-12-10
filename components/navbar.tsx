"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowDown, Menu, X } from "lucide-react"

const links = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#developer-experience" },
  { label: "Native stack", href: "#native-stack" },
  { label: "Architecture", href: "#architecture" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2.5" aria-label="Kestrel home">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary font-mono text-sm font-bold text-primary-foreground">K</span>
          <span className="font-mono text-base font-semibold tracking-tight">Kestrel</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {links.map(({ label, href }) => <a key={href} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{label}</a>)}
        </nav>
        <div className="hidden items-center md:flex"><a href="#download" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">Get the preview <ArrowDown className="size-4" /></a></div>
        <button type="button" className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-muted md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-navigation">{isOpen ? <X className="size-5" /> : <Menu className="size-5" />}</button>
      </div>
      {isOpen && <nav id="mobile-navigation" className="border-t border-border/50 bg-background px-4 py-4 md:hidden" aria-label="Mobile navigation"><div className="flex flex-col gap-1">{links.map(({ label, href }) => <a key={href} href={href} onClick={closeMenu} className="rounded-md px-3 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{label}</a>)}<a href="#download" onClick={closeMenu} className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground">Get the preview <ArrowDown className="size-4" /></a></div></nav>}
    </header>
  )
}
