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
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-border/70 bg-background/80 px-3 shadow-xl shadow-black/20 backdrop-blur-2xl sm:px-5">
        <Link href="/" onClick={closeMenu} className="group flex items-center gap-2.5" aria-label="Kestrel home">
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Herzed_Logo_256.ico-31Xiu71LVDuZkZoTzBWr5cNQ4zIzEm.x-icon" alt="" className="size-8 rounded-lg object-contain transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" />
          <span className="logo-typewriter font-mono text-base font-semibold tracking-tight">Kestrel</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {links.map(({ label, href }) => <a key={href} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{label}</a>)}
        </nav>
        <div className="hidden items-center md:flex"><a href="#download" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">Get the preview <ArrowDown className="size-4" /></a></div>
        <button type="button" className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-muted md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen} aria-controls="mobile-navigation">{isOpen ? <X className="size-5" /> : <Menu className="size-5" />}</button>
      </div>
      {isOpen && <nav id="mobile-navigation" className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-2xl border border-border/70 bg-background/95 px-4 py-4 shadow-xl backdrop-blur-2xl md:hidden" aria-label="Mobile navigation"><div className="flex flex-col gap-1">{links.map(({ label, href }) => <a key={href} href={href} onClick={closeMenu} className="rounded-md px-3 py-3 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{label}</a>)}<a href="#download" onClick={closeMenu} className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground">Get the preview <ArrowDown className="size-4" /></a></div></nav>}
    </header>
  )
}
