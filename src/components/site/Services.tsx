import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import drops from "@/assets/site/work-13329.webp";
import drill from "@/assets/site/work-15694.webp";
import plant from "@/assets/site/work-12740.webp";
import hydro from "@/assets/site/work-16452.webp";
import { capabilities, reasons, services } from "@/content/site";

const photos = [drill, drops, plant, hydro];
const alts = [
  "A directional drill operator feeding rods into the ground",
  "A fiber reel and open handhole beside a sidewalk during a service installation",
  "An operator running a tracked machine beside a Vermeer support trailer",
  "A crew exposing a line at a utility pole",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Services() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const service = services[active];

  const select = (index: number, fromKeyboard = false) => {
    const next = (index + services.length) % services.length;
    setActive(next);
    if (fromKeyboard) {
      queueMicrotask(() => tabRefs.current[next]?.focus());
    }
  };

  return (
    <>
      <section id="services" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-tight">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl leading-[1.08] sm:text-5xl">
              Our Services at a glance
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Dedicated to serving our clients and their customers across the midwest with unmatched
              safety, precision, and professionalism. Our team delivers reliable, tailored solutions
              that meet the unique needs of each community, ensuring every project is completed with
              excellence and care.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div
              role="tablist"
              aria-label="Services"
              aria-orientation="vertical"
              className="flex flex-col lg:col-span-5"
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                  e.preventDefault();
                  select(active + 1, true);
                }
                if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  select(active - 1, true);
                }
                if (e.key === "Home") {
                  e.preventDefault();
                  select(0, true);
                }
                if (e.key === "End") {
                  e.preventDefault();
                  select(services.length - 1, true);
                }
              }}
            >
              {services.map((item, i) => {
                const selected = i === active;
                return (
                  <button
                    key={item.title}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`service-tab-${i}`}
                    aria-selected={selected}
                    aria-controls="service-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(i)}
                    onMouseEnter={() => {
                      if (!reduce && window.matchMedia("(hover: hover)").matches) select(i);
                    }}
                    className={`min-h-16 cursor-pointer border-l-4 px-5 py-5 text-left transition-colors ${
                      selected
                        ? "border-primary bg-secondary text-white"
                        : "border-transparent hover:bg-muted"
                    }`}
                  >
                    <span className={`block text-sm ${selected ? "text-primary" : "text-muted-foreground"}`}>
                      {item.kicker}
                    </span>
                    <span className="mt-1 block font-display text-2xl leading-tight">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id="service-panel"
              aria-labelledby={`service-tab-${active}`}
              className="lg:col-span-7"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={service.title}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <div className="overflow-hidden bg-secondary">
                    <motion.img
                      src={photos[active]}
                      alt={alts[active]}
                      className="aspect-[4/3] w-full object-cover"
                      initial={reduce ? false : { scale: 1.06 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.7, ease }}
                    />
                  </div>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">{service.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-16 grid gap-10 border-t border-foreground/15 pt-12 md:grid-cols-3 lg:gap-16">
            {capabilities.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-2xl">{group.title}</h3>
                <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-foreground/80">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="scroll-mt-24 bg-secondary text-secondary-foreground">
        <div className="container-tight grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl leading-[1.08] sm:text-5xl">Why Choose Us</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-white/75">
              Choose us for unmatched expertise, safety, and commitment to delivering high-quality,
              on-time results every time.
            </p>
            <a href="#contact" className="cta mt-8">
              Talk to the office
            </a>
          </div>
          <ul className="lg:col-span-7">
            {reasons.map((reason, i) => (
              <motion.li
                key={reason}
                className="group flex items-baseline gap-4 border-t border-white/15 py-5 font-display text-2xl leading-tight sm:text-3xl"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: reduce ? 0 : i * 0.06, ease }}
              >
                <span className="text-primary/50 transition-colors group-hover:text-primary" aria-hidden>
                  /
                </span>
                {reason}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
