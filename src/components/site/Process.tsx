import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import locator from "@/assets/site/work-7242.webp";
import drill from "@/assets/site/work-15694.webp";
import plant from "@/assets/site/work-13329.webp";
import yard from "@/assets/site/work-15178.webp";
import { processSteps } from "@/content/site";

const photos = [
  {
    src: locator,
    alt: "A technician walking a utility locator along a residential sidewalk",
  },
  {
    src: drill,
    alt: "A directional drill operator feeding rods into the ground",
  },
  {
    src: plant,
    alt: "A fiber reel and open handhole beside a sidewalk during a service installation",
  },
  {
    src: yard,
    alt: "A crew member restoring a yard beside a utility work sign",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Process() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const step = processSteps[active];
  const photo = photos[active];

  const go = (index: number) => {
    const next = (index + processSteps.length) % processSteps.length;
    setActive(next);
  };

  return (
    <section id="work" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-tight">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.08]">
            From locate to a finished yard.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            A typical drop, walked in order. Pick a step, or move through the job the way a crew
            does.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="How a job runs"
          className="relative mt-12 grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-0"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
              e.preventDefault();
              go(active + 1);
            }
            if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
              e.preventDefault();
              go(active - 1);
            }
            if (e.key === "Home") {
              e.preventDefault();
              go(0);
            }
            if (e.key === "End") {
              e.preventDefault();
              go(processSteps.length - 1);
            }
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-7 right-4 left-4 hidden h-px bg-foreground/15 lg:block"
          />
          {processSteps.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                id={`work-tab-${i}`}
                aria-selected={selected}
                aria-controls="work-panel"
                onClick={() => setActive(i)}
                className="relative z-10 flex cursor-pointer flex-col items-start gap-3 px-1 py-1 text-left lg:px-3"
              >
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center font-display text-xl transition-colors ${
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-foreground hover:text-background"
                  }`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block font-display text-xl leading-tight">{item.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{item.kicker}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="work-panel"
          aria-labelledby={`work-tab-${active}`}
          className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-secondary lg:col-span-7">
            <AnimatePresence initial={false}>
              <motion.img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                className="absolute inset-0 h-full w-full object-cover"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35, ease }}
              />
            </AnimatePresence>
          </div>

          <motion.div
            key={step.title}
            className="flex flex-col justify-center lg:col-span-5"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease }}
          >
              <p className="text-sm text-muted-foreground">
                Step {active + 1} of {processSteps.length}
              </p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl leading-tight">{step.title}</h3>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-foreground/80">{step.body}</p>
              <button
                type="button"
                onClick={() => go(active + 1)}
                className="cta mt-8 w-fit"
              >
                {active === processSteps.length - 1 ? "Start over" : "Next step"}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
