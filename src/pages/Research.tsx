import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Images, Users } from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { RefSectionHead } from "@/components/shared/RefSectionHead";

const RESEARCH_LINKS = [
  {
    label: "People",
    path: "/research/people",
    icon: Users,
    description:
      "Meet the researchers, clinicians, and engineers behind ANAAVI.",
  },
  {
    label: "Gallery",
    path: "/research/gallery",
    icon: Images,
    description:
      "A running visual log of field visits, prototypes, and working sessions.",
  },
];

export function Research() {
  return (
    <>
      <Seo
        title="Research"
        description="The people behind ANAAVI's research, and a running gallery of field visits, prototypes, and working sessions."
      />

      <section className="relative bg-background py-24 lg:py-[120px]">
        <div className="mx-auto w-full max-w-[1180px] px-8">
          <RefSectionHead
            eyebrow="Research"
            title="The work behind the product."
            description="ANAAVI grew out of field research, not a feature roadmap. Explore who's doing that work, and what it looks like along the way."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {RESEARCH_LINKS.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link
                  to={item.path}
                  className="group flex h-full flex-col gap-5 rounded-2xl border border-border bg-surface p-8 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-primary">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="mb-2 font-serifDisplay text-xl font-semibold text-foreground">
                      {item.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}