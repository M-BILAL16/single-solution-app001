import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CapabilityMatrix } from "@/components/sections/CapabilityMatrix";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { InteractiveWorkflows } from "@/components/sections/InteractiveWorkflows";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { WhySingleSolution } from "@/components/sections/WhySingleSolution";
import { WorkflowSection } from "@/components/sections/WorkflowSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <ServicesSection />
        <WorkflowSection />
        <CapabilityMatrix />
        <CaseStudiesSection />
        <ProjectsSection />
        <WhySingleSolution />
        <InteractiveWorkflows />
        <TrustSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
