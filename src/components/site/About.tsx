import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import crew from "@/assets/site/work-12577.webp";
import { coverage, values } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  const reduce = useReducedMotion();
  const [place, setPlace] = useState(0);
  const selected = coverage[place];

  return (
    <section id="about" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-tight grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <motion.img
            src={crew}
            alt="Three Subterraneus crew members standing in front of a company truck"
            className="aspect-[4/5] w-full object-cover object-center"
            loading="lazy"
            initial={reduce ? false : { clipPath: "inset(8% 8% 8% 8%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease }}
          />
        </div>

        <div className="lg:col-span-7">
          <h2 className="max-w-xl font-display text-4xl leading-[1.08] sm:text-5xl">
            A people-focused underground construction company.
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-foreground/80">
            <p>
              Subterraneus Inc was founded in 2017 as an owner-operated drop construction company
              in southwest Wisconsin. The mission stayed simple as the company grew: support the
              people doing the work, and deliver the cleanest, highest-quality plant to clients
              and the communities they serve.
            </p>
            <p>
              Today that is more than 50 employees and service partners, with locations in
              Wisconsin, Minnesota, Missouri, North Dakota, and Michigan. The specialty is telecommunications
              construction and infrastructure support for internet providers of every size, from
              a local ISP to a national carrier.
            </p>
          </div>

          <div className="mt-12 max-w-2xl">
            <p className="text-sm text-muted-foreground">Where crews are working</p>
            <div
              role="tablist"
              aria-label="Service states"
              className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5"
            >
              {coverage.map((item, i) => {
                const on = i === place;
                return (
                  <button
                    key={item.state}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="coverage-panel"
                    onClick={() => setPlace(i)}
                    className={`min-h-12 cursor-pointer px-3 text-left text-sm font-semibold transition-colors ${
                      on
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground hover:bg-foreground hover:text-background"
                    }`}
                  >
                    {item.state}
                  </button>
                );
              })}
            </div>
            <div id="coverage-panel" role="tabpanel" className="mt-4 min-h-[4.5rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={selected.state}
                  className="max-w-xl text-[15px] leading-relaxed text-foreground/80"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease }}
                >
                  {selected.detail}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <dl className="mt-10 grid max-w-2xl gap-x-10 gap-y-8 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="border-t border-foreground/15 pt-4 transition-colors hover:border-primary"
              >
                <dt className="font-display text-2xl">{v.title}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{v.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
