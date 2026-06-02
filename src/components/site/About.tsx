import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import project1 from "@/assets/project-1.jpg";
import project3 from "@/assets/project-3.jpg";

const points = [
  "Founded in 2017 in Southwest Wisconsin",
  "50+ employees and growing service partners",
  "Trusted by local ISPs and national leaders",
  "Safety-first, people-focused culture",
];

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="container-tight grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-12 bg-primary" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              About Subterraneus
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05]">
            Reliable telecom &<br />
            <span className="lime-strip">underground</span> construction<br />
            across the Midwest.
          </h2>
          <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
            Subterraneus Inc is a people-focused underground construction company founded in 2017 in
            Southwest Wisconsin. From a small owner-operated team, we've grown to over 50 employees
            and service partners across the Midwest. We specialize in telecommunications construction
            and infrastructure support for ISPs of all sizes — from local providers to major industry leaders.
          </p>

          <ul className="mt-8 grid sm:grid-cols-2 gap-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm font-medium">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={project3}
              alt="Subterraneus crew on site"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 hidden md:block w-2/3 aspect-square overflow-hidden border-8 border-background shadow-[var(--shadow-elegant)]">
            <img
              src={project1}
              alt="Telecom workers"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -top-6 -right-6 bg-primary text-primary-foreground px-6 py-5 shadow-[var(--shadow-lime)]">
            <div className="font-display text-5xl font-bold leading-none">8+</div>
            <div className="text-xs uppercase tracking-widest mt-1">Years Strong</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
