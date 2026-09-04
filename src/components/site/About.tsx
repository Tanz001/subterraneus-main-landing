import { motion } from "framer-motion";
import van from "@/assets/van.jpeg";
import truck1 from "@/assets/truck1.jpeg";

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
              Hydro Excavation
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05]">
            Safer. More precise.
            <br />
            <span className="lime-strip">Clear visibility</span>
            <br />
            underground.
          </h2>
          <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
            Our hydro excavation services provide a safer, more precise way to expose underground
            utilities and infrastructure. Using high-pressure water and industrial-strength vacuum
            excavation, we remove soil without relying on traditional mechanical digging
            methods—giving your crew a clear view of what&apos;s beneath the surface.
          </p>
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
              src={truck1}
              alt="Subterraneus hydro excavation truck"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -left-6 hidden md:block w-1/2 aspect-[4/3] overflow-hidden border-8 border-background shadow-[var(--shadow-elegant)]">
            <img
              src={van}
              alt="Subterraneus service fleet"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
