import { Seo } from "@/components/shared/Seo";
import { FeaturesPreview } from "@/components/home/FeaturesPreview";
import { ProblemSection } from "@/components/about/ProblemSection";
import { WhatAnaaviIs } from "@/components/about/WhatAnaaviIs";
import { PipelineSteps } from "@/components/about/PipelineSteps";
import { ApproachSection } from "@/components/about/ApproachSection";
import { RecognitionSection } from "@/components/about/RecognitionSection";

export function About() {
  return (
    <>
      <Seo
        title="About"
        description="Why ANAAVI exists, what it's built to do, and how its five-layer pipeline turns real-time signal into consistent, private support for neurodiverse children."
      />
      <WhatAnaaviIs />
      <div id="features">
        <FeaturesPreview />
      </div>
      <ProblemSection />
      <PipelineSteps />
      <ApproachSection />
      <RecognitionSection />
    </>
  );
}
