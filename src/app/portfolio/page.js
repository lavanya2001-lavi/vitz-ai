import { HeroSection, ShowcaseSection } from "@/sections/portfolio";
import { CTASection } from "@/sections/home";

/**
 * Portfolio Route composition.
 */
export default function PortfolioPage() {
  return (
    <>
      <HeroSection />
      <ShowcaseSection />
      <CTASection />
    </>
  );
}
