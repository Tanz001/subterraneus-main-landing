import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString() + suffix);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration: 2, ease: [0.22, 1, 0.36, 1] });
      return () => controls.stop();
    }
  }, [inView, to, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const stats = [
  { value: 50, suffix: "+", label: "Skilled Employees" },
  { value: 4, label: "States Served" },
  { value: 8, suffix: "+", label: "Years In Business" },
  { value: 1200, suffix: "+", label: "Projects Completed" },
];

export function Stats() {
  return (
    <section className="bg-primary text-primary-foreground py-16 lg:py-20">
      <div className="container-tight grid grid-cols-2 lg:grid-cols-4 gap-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center lg:text-left border-t-2 border-primary-foreground/20 pt-6"
          >
            <div className="font-display text-5xl lg:text-7xl font-bold leading-none">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-3 text-xs lg:text-sm font-semibold uppercase tracking-widest">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
