import { Hero } from "@/components/home/Hero"
import { ProductShowcase } from "@/components/home/ProductShowcase"
import { FeaturesGrid } from "@/components/home/FeaturesGrid"
import { DifferenceSection } from "@/components/home/DifferenceSection"
import { CollectionGrid } from "@/components/home/CollectionGrid"
import { TechnologySection } from "@/components/home/TechnologySection"
import { SocialProof } from "@/components/home/SocialProof"
import { Newsletter } from "@/components/home/Newsletter"
import { PopupCTA } from "@/components/ui/PopupCTA"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <FeaturesGrid />
      <DifferenceSection />
      <ProductShowcase />
      <CollectionGrid />
      <TechnologySection />
      <SocialProof />
      <Newsletter />
      <PopupCTA />
    </div>
  )
}
