import { motion } from "framer-motion";
import { RefSectionHead } from "@/components/shared/RefSectionHead";
import { RESEARCHERS } from "@/lib/data/research";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function PeopleSection() {
  return (
    <section className="relative bg-background py-24 lg:py-[120px]">
      <div className="mx-auto w-full max-w-[1180px] px-8">
        <RefSectionHead
          eyebrow="The People"
          title="A small team spanning research, clinical practice, and engineering."
          description="ANAAVI is built by people who've spent time in the classrooms and clinics the system is designed for — not just at a whiteboard."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCHERS.map((person, index) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface-2 font-serifDisplay text-sm font-semibold text-primary">
                {getInitials(person.name)}
              </div>
              <div>
                <h3 className="font-serifDisplay text-lg font-semibold text-foreground">
                  {person.name}
                </h3>
                <p className="text-sm font-medium text-primary">{person.role}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted">{person.focus}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}