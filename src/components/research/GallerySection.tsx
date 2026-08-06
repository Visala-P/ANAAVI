import { motion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import { RefSectionHead } from "@/components/shared/RefSectionHead";
import { GALLERY_ITEMS } from "@/lib/data/research";

export function GallerySection() {
  return (
    <section className="relative bg-background py-24 lg:py-[120px]">
      <div className="mx-auto w-full max-w-[1180px] px-8">
        <RefSectionHead
          eyebrow="The Gallery"
          title="Field visits, prototypes, and working sessions."
          description="A running visual log from the field research, design reviews, and internal builds that shaped ANAAVI along the way."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.figure
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-surface-2 bg-dot-grid">
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                <ImageIcon
                  className="relative h-8 w-8 text-muted transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="sr-only">{item.title} placeholder image</span>
              </div>
              <figcaption className="flex flex-col gap-1 p-5">
                <span className="font-serifDisplay text-base font-semibold text-foreground">
                  {item.title}
                </span>
                <span className="text-sm text-muted">{item.caption}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}