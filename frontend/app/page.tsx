import { AboutSection } from "@/components/landing/AboutSection";
import { DottedHospitalJourney } from "@/components/landing/DottedHospitalJourney";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { ProductPreviewSection } from "@/components/landing/ProductPreviewSection";
import { ResearchSection } from "@/components/landing/ResearchSection";
import { TechnologySection } from "@/components/landing/TechnologySection";
import { WorkflowSection } from "@/components/landing/WorkflowSection";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#242424]">
      <LandingNavbar />
      <main>
        <DottedHospitalJourney />
        <AboutSection />
        <WorkflowSection />
        <TechnologySection />
        <ResearchSection />
        <FeaturesSection />
        <ProductPreviewSection />
      </main>
      <LandingFooter />
    </div>
  );
}
