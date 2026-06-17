import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
// import { BentoSection } from "@/components/sections/BentoSection";
// import { CapabilityMatrix } from "@/components/sections/CapabilityMatrix";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { CounterSection } from "@/components/sections/CounterSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
// import { InteractiveWorkflows } from "@/components/sections/InteractiveWorkflows";
import { ProblemSection } from "@/components/sections/ProblemSection";
// import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialReelSection } from "@/components/sections/TestimonialReelSection";
// import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
// import { TrustSection } from "@/components/sections/TrustSection";
// import { WhySingleSolution } from "@/components/sections/WhySingleSolution";
import { WorkflowSection } from "@/components/sections/WorkflowSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <CounterSection />
        <ProblemSection />
        {/* What we do */}
        {/* <BentoSection /> */}
        <WorkflowSection />
        {/* Capability System — One operating layer connecting strategy, craft, code, automation, and growth. */}
        {/* <CapabilityMatrix /> */}
        <CaseStudiesSection />
        {/* Completed Projects */}
        {/* <ProjectsSection /> */}
        {/* Why Single Solution */}
        {/* <WhySingleSolution /> */}
        {/* Automation Workflows */}
        {/* <InteractiveWorkflows /> */}
        {/* Trust and Standards */}
        {/* <TrustSection /> */}
        {/* Client feedback */}
        {/* <TestimonialsSection /> */}
        <TestimonialReelSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
