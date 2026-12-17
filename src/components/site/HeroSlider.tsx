import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import excavator from "@/assets/site/work-14690.webp";
import drill from "@/assets/site/work-15694.webp";
import crew from "@/assets/site/work-12577.webp";

const slides = [
  {
    src: excavator,
    title: "Yard work, done clean",
    alt: "Tracked excavator cutting sod on a residential restoration",
  },
  {
    src: drill,
    title: "Trenchless when it counts",
    alt: "Directional drill operator feeding rods into the ground",
  },
  {
    src: crew,
    title: "The people on the job",
    alt: "Subterraneus crew in front of a company truck",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;
const DURATION = 5000;

export function HeroSlider() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const slide = slides[index];
  const playing = !paused && visible;

  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(t);
  }, [playing, index]);

  const go = (next: number) => setIndex((next + slides.length) % slides.length);

  return (
    <section
      id="home"
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-secondary"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(index + 1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(index - 1);
        }
      }}
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className="absolute inset-0 h-full w-full object-cover"
          initial={reduce ? false : { opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.15, ease }}
          fetchPriority="high"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />

      <div className="sr-only" aria-live="polite">
        {slide.title}. {slide.alt}
      </div>

      <div className="relative z-10 flex h-full flex-col justify-center pt-24 container-tight">
        <motion.p
          className="font-display text-3xl font-bold uppercase tracking-wide text-primary sm:text-4xl md:text-5xl"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          Subterraneus
        </motion.p>
        <motion.h1
          className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-[0.95] text-white sm:text-5xl lg:text-7xl"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
        >
          Telecom and underground
          <br />
          construction across
          <br />
          the Midwest.
        </motion.h1>
        <motion.p
          className="mt-8 max-w-2xl text-xl font-medium text-white/90 sm:text-2xl"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease }}
        >
          Janesville, Wisconsin. Serving Wisconsin, Minnesota, Missouri, North Dakota, and Michigan.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36, ease }}
        >
          <a href="#contact" className="cta h-14 px-8">
            Get a quote
          </a>
          <a href="#services" className="cta-ghost h-14 px-8">
            Our services
          </a>
        </motion.div>
      </div>

      <div className="absolute right-0 bottom-24 left-0 z-10 container-tight lg:bottom-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="hidden text-xs uppercase tracking-[0.3em] text-white/55 sm:block">
            Qui vivunt sub terra
          </p>

          <div className="ml-auto flex items-center gap-2">
            <p className="mr-3 hidden max-w-[14rem] text-right text-sm text-white/80 md:block">
              {slide.title}
            </p>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous photo"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-secondary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-secondary"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next photo"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-secondary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="ml-1 flex">
              {slides.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show photo ${i + 1}: ${item.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center"
                >
                  <span className={`h-1 ${i === index ? "w-10 bg-primary" : "w-6 bg-white/30"}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {playing && (
        <motion.div
          key={slide.src}
          aria-hidden
          className="absolute bottom-0 left-0 z-20 h-1 origin-left bg-primary"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: DURATION / 1000, ease: "linear" }}
          style={{ width: "100%" }}
        />
      )}
    </section>
  );
}
