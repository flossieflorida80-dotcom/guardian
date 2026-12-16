import { HomeHero } from '@/components/home/home-hero'
import { HowItWorks } from '@/components/home/how-it-works'
import { PaymentSection } from '@/components/home/payment-section'
import { RouteCards } from '@/components/home/route-cards'
import { ServicesPreview } from '@/components/home/services-preview'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <RouteCards />
      <HowItWorks />
      <PaymentSection />
      <ServicesPreview />
    </>
  )
}
