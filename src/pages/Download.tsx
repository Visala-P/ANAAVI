import { Seo } from "@/components/shared/Seo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DownloadCard } from "@/components/download/DownloadCard";
import { DOWNLOAD_PLATFORMS } from "@/lib/data/download";

export function Download() {
  return (
    <>
      <Seo
        title="Download"
        description="Get ANAAVI on Windows, macOS, Linux, Android, or iOS. See system requirements for every platform."
      />
      <section className="py-24 sm:py-32">
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Get ANAAVI"
            title="One assistant, every device"
            description="ANAAVI apps are rolling out platform by platform. Check back soon, or join the waitlist to hear the moment yours is ready."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DOWNLOAD_PLATFORMS.map((platform, index) => (
              <DownloadCard key={platform.id} platform={platform} index={index} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
