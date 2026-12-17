import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const facts = [
  {
    value: 2017,
    suffix: "",
    title: "Founded",
    body: "Started as an owner-operated drop company in southwest Wisconsin.",
  },
  {
    value: 50,
    suffix: "+",
    title: "People",
    body: "Employees and service partners, grown from a small crew.",
  },
  {
    value: 5,
    suffix: "",
    title: "States",
    body: "Wisconsin, Minnesota, Missouri, North Dakota, and Michigan, with room for the right job beyond them.",
  },
];

function Count({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [current, setCurrent] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setCurrent(value);
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {current}
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="Company facts" className="bg-primary text-primary-foreground">
      <div className="container-tight grid md:grid-cols-3">
        {facts.map((fact, i) => (
          <div
            key={fact.title}
            className={`py-8 lg:py-10 ${i > 0 ? "md:border-l md:border-primary-foreground/25 md:pl-8" : ""} ${
              i < facts.length - 1 ? "border-b md:border-b-0 border-primary-foreground/25" : ""
            }`}
          >
            <p className="font-display text-5xl lg:text-6xl leading-none">
              <Count value={fact.value} />
              {fact.suffix}
            </p>
            <h2 className="mt-3 font-display text-2xl leading-tight">{fact.title}</h2>
            <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-primary-foreground/80">{fact.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
