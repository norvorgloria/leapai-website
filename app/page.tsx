import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Founder } from "@/components/sections/Founder";
import { Paradigm } from "@/components/sections/Paradigm";
import { Demo } from "@/components/sections/Demo";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Underserved } from "@/components/sections/Underserved";
import { ImpactDashboard } from "@/components/sections/ImpactDashboard";
import { Funding } from "@/components/sections/Funding";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Sustainability } from "@/components/sections/Sustainability";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Founder />
      <Paradigm />
      <Demo />
      <HowItWorks />
      <Underserved />
      <ImpactDashboard />
      <Funding />
      <Ecosystem />
      <Sustainability />
      <FinalCTA />
    </>
  );
}
