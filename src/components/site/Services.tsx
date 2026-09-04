import { motion } from "framer-motion";
import {
  Shield,
  Crosshair,
  Droplets,
  HardHat,
  Zap,
  Search,
  Building2,
  ArrowUpRight,
} from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Protect Underground Utilities",
    desc: "Expose gas, electric, fiber, water, sewer, and other underground infrastructure with precision—helping reduce the risk of costly utility strikes and damage.",
  },
  {
    icon: Crosshair,
    title: "Precision Excavation",
    desc: "Hydro excavation allows us to dig exactly where you need us to, making it ideal for congested utility corridors and sensitive work areas.",
  },
  {
    icon: Droplets,
    title: "Water + Vacuum Technology",
    desc: "High-pressure water breaks up the soil while our powerful vacuum system removes the material quickly and efficiently.",
  },
  {
    icon: HardHat,
    title: "Safer Than Mechanical Digging",
    desc: "Minimize the risk associated with excavators, backhoes, and other mechanical digging around existing utilities and infrastructure.",
  },
  {
    icon: Zap,
    title: "Fast, Efficient & Productive",
    desc: "Our crews are focused on getting the excavation completed efficiently so your project can keep moving.",
  },
  {
    icon: Search,
    title: "Daylighting & Utility Locating",
    desc: "Expose utilities at critical crossing points, tie-ins, bore paths, and work zones so crews can see exactly what they're working around.",
  },
  {
    icon: Building2,
    title: "Built for Construction",
    desc: "From major infrastructure projects to residential service work, our equipment and crews support contractors, utility companies, municipalities, and excavation teams.",
  },
];

const daylighting = [
  {
    title: "Utility Daylighting",
    desc: "Precisely expose existing underground utilities before excavation, boring, trenching, or construction.",
  },
  {
    title: "Crossings & Utility Verification",
    desc: "Expose utilities at proposed crossing locations to verify depth, location, and alignment.",
  },
  {
    title: "HDD Support",
    desc: "Daylighting and potholing support for horizontal directional drilling—helping drill crews identify and safely cross existing utilities.",
  },
  {
    title: "Pole & Structure Excavation",
    desc: "Remove soil around utility poles, structures, foundations, and other difficult-to-access areas.",
  },
  {
    title: "Trenching & Excavation",
    desc: "Use hydro excavation where traditional excavation methods are too aggressive, restrictive, or risky.",
  },
  {
    title: "Emergency Utility Exposure",
    desc: "Rapidly expose underground infrastructure when unexpected conditions or utility conflicts bring a project to a halt.",
  },
];

export function Services() {
  return (
    <>
      <section className="py-24 lg:py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 right-0 font-display text-[18vw] font-bold text-white/[0.03] leading-none select-none whitespace-nowrap"
        >
          WHY HYDRO
        </div>

        <div className="container-tight relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-primary" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                Why choose hydro excavation
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05]">
              Precision where it matters most.
            </h2>
          </div>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
            {reasons.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
                  className="group relative bg-secondary p-8 lg:p-10 hover:bg-primary hover:text-primary-foreground transition-colors duration-500"
                >
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                  <Icon
                    className="h-10 w-10 text-primary group-hover:text-primary-foreground transition-colors"
                    strokeWidth={1.5}
                  />
                  <div className="mt-8 text-xs font-mono opacity-60">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold uppercase leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/70 group-hover:text-primary-foreground/85 transition-colors">
                    {s.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services" className="py-24 lg:py-32 bg-background">
        <div className="container-tight">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-primary" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Our daylighting services
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05]">
              Built for the work
              <br />
              under your boots.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Whether you&apos;re preparing for an HDD installation, verifying existing utilities,
              investigating an unknown line, or working in a congested right-of-way—we give you the
              visibility to make informed decisions.
            </p>
          </motion.div>

          <div className="mt-16 grid md:grid-cols-2 gap-x-12 gap-y-0">
            {daylighting.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                className="border-t border-foreground/15 py-8 group"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-sm text-primary mt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
