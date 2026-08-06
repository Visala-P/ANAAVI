import { Seo } from "@/components/shared/Seo";
import { GallerySection } from "@/components/research/GallerySection";

export function ResearchGallery() {
  return (
    <>
      <Seo
        title="Research — Gallery"
        description="A running visual log of field visits, prototypes, and working sessions behind ANAAVI."
      />
      <GallerySection />
    </>
  );
}