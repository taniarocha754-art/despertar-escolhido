import { HeroSection } from "@/components/hero-section"
import { PainPointsSection } from "@/components/pain-points-section"
import { SignsSection } from "@/components/signs-section"
import { MethodSection } from "@/components/method-section"
import { BenefitsSection } from "@/components/benefits-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { OfferSection } from "@/components/offer-section"
import { FinalCtaSection } from "@/components/final-cta-section"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <PainPointsSection />
      <SignsSection />
      <MethodSection />
      <BenefitsSection />
      <TestimonialsSection />
      <OfferSection />
      <FinalCtaSection />
    </main>
  )
}
