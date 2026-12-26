import { HomeHero } from '@/components/home/home-hero'
import { HowItWorks } from '@/components/home/how-it-works'
import { PaymentSection } from '@/components/home/payment-section'
import { RouteCards } from '@/components/home/route-cards'
import { ServicesPreview } from '@/components/home/services-preview'
import { LuxuryFeatures } from '@/components/home/luxury-features'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <LuxuryFeatures />
      <RouteCards />
      <HowItWorks />
      <PaymentSection />
      <ServicesPreview />
    </>
  )
}
