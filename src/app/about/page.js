import {
  HeroSection,
  OurStorySection,
  TeamSection,
  VisionMissionSection,
  HowWeHelpSection,
  GrowthMindsetSection,
  CtaSection
} from "@/sections/about";
import { CTASection } from "@/sections/home";


/**
 * About Route composition.
 */
export default function AboutPage() {
  return (
    <>
      <HeroSection />
      <OurStorySection />
      <VisionMissionSection />
      <HowWeHelpSection />
      <GrowthMindsetSection />
      <CtaSection />
      {/* <TeamSection /> */}
      {/* <CTASection /> */}
    </>
  );
}
