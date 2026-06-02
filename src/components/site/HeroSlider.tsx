import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import { Button } from "@/components/ui/button";

const slides = [
  {
    image: hero1,
    eyebrow: "Underground Construction",
    title: "Building the Midwest,\nFrom the Ground Down.",
    sub: "Precision excavation and telecom infrastructure across Wisconsin, Minnesota, Missouri and North Dakota.",
  },
  {
    image: hero2,
    eyebrow: "Directional Drilling",
    title: "Trenchless. Clean.\nUncompromising.",
    sub: "Low-impact horizontal directional drilling that respects the land and the community above it.",
  },
  {
    image: hero3,
    eyebrow: "Telecom Infrastructure",
    title: "Connecting Communities\nOne Line at a Time.",
    sub: "Trusted by ISPs of every size — from local providers to national industry leaders.",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[index];

  return (
    <section id="home" className="relative h-screen min-h-[680px] w-full overflow-hidden bg-secondary">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(var(--color-primary)_1px,transparent_1px),linear-gradient(90deg,var(--color-primary)_1px,transparent_1px)] [background-size:60px_60px]" />

      <div className="relative z-10 h-full container-tight flex flex-col justify-center pt-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-primary" />
              <span className="text-primary text-xs font-semibold uppercase tracking-[0.25em]">
                {slide.eyebrow}
              </span>
            </div>
            <h1 className="font-display text-white text-5xl sm:text-6xl lg:text-8xl font-bold uppercase leading-[0.95] whitespace-pre-line">
              {slide.title}
            </h1>
            <p className="mt-8 text-lg text-white/80 max-w-xl leading-relaxed">
              {slide.sub}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 h-14 font-semibold tracking-wider uppercase text-sm">
                <a href="#contact">Get a Quote <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-none px-8 h-14 font-semibold tracking-wider uppercase text-sm bg-transparent border-white/30 text-white hover:bg-white hover:text-secondary">
                <a href="#services">Our Services</a>
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slider controls */}
        <div className="absolute bottom-10 left-0 right-0 container-tight flex items-end justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
              className="h-12 w-12 border border-white/30 text-white flex items-center justify-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIndex((i) => (i + 1) % slides.length)}
              className="h-12 w-12 border border-white/30 text-white flex items-center justify-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="ml-4 text-white/70 text-sm font-mono">
              <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
              <span className="mx-2">/</span>
              <span>{String(slides.length).padStart(2, "0")}</span>
            </div>
          </div>
          <div className="hidden md:flex gap-1">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className="h-1 w-12 bg-white/20 overflow-hidden"
                aria-label={`Slide ${i + 1}`}
              >
                {i === index && (
                  <motion.div
                    key={index}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 6, ease: "linear" }}
                    className="h-full bg-primary"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
