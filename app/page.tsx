import { Navbar } from "@/components/navbar"
import { ScrollReveal } from "@/components/scroll-reveal"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { FeaturesSection } from "@/components/features-section"
import { DeveloperExperience } from "@/components/developer-experience"
import { CodeSection } from "@/components/code-section"
import { DocsSection } from "@/components/docs-section"
import { EnterpriseSection } from "@/components/enterprise-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ScrollReveal><HeroSection /></ScrollReveal>
      <ScrollReveal><StatsSection /></ScrollReveal>
      <ScrollReveal><FeaturesSection /></ScrollReveal>
      <ScrollReveal><DeveloperExperience /></ScrollReveal>
      <ScrollReveal><CodeSection /></ScrollReveal>
      <ScrollReveal><DocsSection /></ScrollReveal>
      <ScrollReveal><EnterpriseSection /></ScrollReveal>
      <ScrollReveal><CTASection /></ScrollReveal>
      <Footer />
    </main>
  )
}
