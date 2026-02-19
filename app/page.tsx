import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { ShowcaseSection } from "@/components/showcase-section"
import { StatsSection } from "@/components/stats-section"
import { FeatureGrid } from "@/components/feature-grid"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ShowcaseSection />
      <StatsSection />
      <FeatureGrid />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
