import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import truck1 from "@/assets/truck1.jpeg";
import van1 from "@/assets/van1.jpeg";
import poster from "@/assets/poster.jpeg";
import { Button } from "@/components/ui/button";

const images = [truck1, van1, poster];

export function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[680px] w-full overflow-hidden bg-secondary">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={images[index]}
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full container-tight flex flex-col justify-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="max-w-4xl"
        >
          <p className="font-display text-primary text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide">
            Subterraneus
          </p>
          <h1 className="mt-4 font-display text-white text-4xl sm:text-5xl lg:text-7xl font-bold uppercase leading-[0.95]">
            Precision Daylighting.
            <br />
            Powerful Results.
          </h1>
          <p className="mt-8 text-xl sm:text-2xl text-white/90 font-medium max-w-2xl">
            Know What&apos;s Underground Before You Dig.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 h-14 font-semibold tracking-wider uppercase text-sm"
            >
              <a href="#contact">
                Schedule Daylighting <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none px-8 h-14 font-semibold tracking-wider uppercase text-sm bg-transparent border-white/35 text-white hover:bg-white hover:text-secondary"
            >
              <a href="#services">Our Services</a>
            </Button>
          </div>
        </motion.div>

        <div className="absolute bottom-10 left-0 right-0 container-tight flex items-center justify-between">
          <p className="hidden sm:block text-xs uppercase tracking-[0.3em] text-white/50">
            Qui vivunt sub terra
          </p>
          <div className="flex gap-1.5 ml-auto">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Image ${i + 1}`}
                className={`h-1 transition-all duration-500 ${
                  i === index ? "w-10 bg-primary" : "w-6 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
