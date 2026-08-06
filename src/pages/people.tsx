import { Seo } from "@/components/shared/Seo";
import { PeopleSection } from "@/components/research/PeopleSection";

export function ResearchPeople() {
  return (
    <>
      <Seo
        title="Research — People"
        description="Meet the researchers, clinicians, and engineers behind ANAAVI."
      />
      <PeopleSection />
    </>
  );
}