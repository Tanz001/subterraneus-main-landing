import { motion } from "framer-motion";
import { Drill, Cable, HardHat, Droplets, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Drill,
    title: "Horizontal Directional Drilling",
    desc: "Trenchless excavation is the cleanest, most effective method for low-impact underground product placement. We use the newest, most sophisticated equipment available.",
  },
  {
    icon: Cable,
    title: "Service Installation",
    desc: "Our seasoned drop crews are clean, efficient and ready for fiber, coax, copper, dog fences or electrical — underground drop buries are our core focus.",
  },
  {
    icon: HardHat,
    title: "OSP Construction",
    desc: "With a fleet that includes tracked plows, directional drills and excavators, we can build outside plant infrastructure from the ground up for projects of any size.",
  },
  {
    icon: Droplets,
    title: "Hydro-Excavation",
    desc: "The safest way to daylight existing utilities, place new products in high-traffic areas, or clean out hard-to-reach spots — minimizing impact every time.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
      {/* big background type */}
      <div aria-hidden className="pointer-events-none absolute -top-10 right-0 font-display text-[20vw] font-bold text-white/[0.03] leading-none select-none whitespace-nowrap">
        SERVICES
      </div>

      <div className="container-tight relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-12 bg-primary" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              What we do
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05]">
            Our services at a glance.
          </h2>
          <p className="mt-6 text-lg text-white/70 leading-relaxed">
            Dedicated to serving clients and their communities across the Midwest with unmatched
            safety, precision and professionalism — tailored solutions that meet the unique needs
            of every project.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative bg-secondary p-8 lg:p-10 hover:bg-primary hover:text-primary-foreground transition-colors duration-500 cursor-pointer overflow-hidden"
              >
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-6 w-6" />
                </div>
                <Icon className="h-12 w-12 text-primary group-hover:text-primary-foreground transition-colors" strokeWidth={1.5} />
                <div className="mt-8 text-xs font-mono opacity-60">0{i + 1}</div>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight">
                  {s.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/70 group-hover:text-primary-foreground/80 transition-colors">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
