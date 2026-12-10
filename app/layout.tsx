import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Kestrel — Native Rust Workspace for Agentic Engineering",
  description:
    "Meet Kestrel: a pure native Rust + Iced workspace for code editing, AI agent orchestration, MCP tools, and embedded terminals.",
  generator: "v0.app",
  icons: {
    icon: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Herzed_Logo_256.ico-31Xiu71LVDuZkZoTzBWr5cNQ4zIzEm.x-icon",
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#101211",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
