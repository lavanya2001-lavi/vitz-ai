import { HeroSection, ListSection, AIAutomationSection, SolutionsShowcaseSection } from "@/sections/solutions";
import { CTASection } from "@/sections/home";

/**
 * Solutions Route composition.
 */
export default function SolutionsPage() {
  return (
    <>
      <HeroSection />
      <ListSection />
      <AIAutomationSection />
      <SolutionsShowcaseSection />
      <CTASection />
    </>
  );
}
