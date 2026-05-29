import { HeroSection, ListSection } from "@/sections/industries";
import { CTASection } from "@/sections/home";
import { IndustryExpertiseSection } from "@/sections/industries";

/**
 * Industries Route composition.
 */
export default function IndustriesPage() {
  return (
    <>
      <HeroSection />
      {/* <ListSection /> */}
      <IndustryExpertiseSection />
      <CTASection />
    </>
  );
}
