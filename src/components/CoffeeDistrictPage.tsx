import { Header } from "./Header";
import { Hero } from "./Hero";
import { CategoryStrip } from "./CategoryStrip";
import { WhySection } from "./WhySection";
import { PastryShowcase } from "./PastryShowcase";
import { StorySection } from "./StorySection";
import { ExperienceSection } from "./ExperienceSection";
import { ShopPreview } from "./ShopPreview";
import { Locations } from "./Locations";
import { Newsletter } from "./Newsletter";
import { Footer } from "./Footer";

export function CoffeeDistrictPage() {
  return (
    <>
      <Header />
      <main className="lg:pb-0 pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
        <Hero />
        <CategoryStrip />
        <WhySection />
        <PastryShowcase />
        <StorySection />
        <ExperienceSection />
        <ShopPreview />
        <Locations />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
