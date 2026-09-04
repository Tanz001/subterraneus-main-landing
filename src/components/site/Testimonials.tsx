import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import truck1 from "@/assets/truck1.jpeg";
import van1 from "@/assets/van1.jpeg";
import poster from "@/assets/poster.jpeg";
import project2 from "@/assets/project-2.jpg";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  highlights: string[];
  caption: string;
  image: string;
  rating: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Marcus Hale",
    role: "Project Manager · Midwest Utility Partners",
    quote:
      "On a congested right-of-way with live gas and fiber, precision daylighting is non-negotiable. Subterraneus exposed every crossing cleanly so our crews could dig with zero utility strikes.",
    highlights: ["precision daylighting is non-negotiable", "zero utility strikes"],
    caption: "Zero strikes",
    image: truck1,
    rating: 5,
  },
  {
    name: "Elena Rostova",
    role: "HDD Superintendent · Northern Bore Co.",
    quote:
      "Before every bore path, we needed clear visibility underground. Their hydro vac crews verified depth and alignment at each crossing—keeping our drill schedule on track and our utilities protected.",
    highlights: ["clear visibility underground", "utilities protected"],
    caption: "On track",
    image: van1,
    rating: 5,
  },
  {
    name: "James Ortiz",
    role: "Construction Lead · Prairie Fiber Build",
    quote:
      "Mechanical digging was too aggressive for this corridor. Water and vacuum excavation gave us exact holes at tie-ins and poles, and the job never stalled waiting on exposure.",
    highlights: ["Water and vacuum excavation", "job never stalled"],
    caption: "Exact holes",
    image: project2,
    rating: 5,
  },
  {
    name: "Sarah Kim",
    role: "Municipal Engineer · City of Rock County",
    quote:
      "When an unknown line stopped our trench overnight, Subterraneus responded fast. Emergency utility exposure got us eyes on the conflict and the project moving again by morning.",
    highlights: ["responded fast", "project moving again"],
    caption: "Night ready",
    image: poster,
    rating: 5,
  },
];

function QuoteText({ quote, highlights }: { quote: string; highlights: string[] }) {
  const parts: { text: string; highlight: boolean }[] = [];
  let remaining = quote;

  for (const h of highlights) {
    const idx = remaining.indexOf(h);
    if (idx === -1) continue;
    if (idx > 0) parts.push({ text: remaining.slice(0, idx), highlight: false });
    parts.push({ text: h, highlight: true });
    remaining = remaining.slice(idx + h.length);
  }
  if (remaining) parts.push({ text: remaining, highlight: false });

  if (parts.length === 0) {
    return <>{quote}</>;
  }

  return (
    <>
      {parts.map((p, i) =>
        p.highlight ? (
          <span key={i} className="underline decoration-primary/70 decoration-2 underline-offset-4">
            {p.text}
          </span>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const t = testimonials[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#0B0E11] py-24 lg:py-32 text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container-tight relative grid lg:grid-cols-[0.9fr_1.1fr_1.2fr] gap-12 lg:gap-8 items-center">
        {/* Left: title + controls */}
        <div>
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Field Voices
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[0.95]">
            Satisfied
            <br />
            Clients
          </h2>

          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="h-12 w-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="h-12 w-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-5 text-sm tracking-[0.2em] text-white/45 font-medium">
            {String(index + 1).padStart(2, "0")} — {String(total).padStart(2, "0")}
          </div>
        </div>

        {/* Center: polaroid stack */}
        <div className="relative flex justify-center py-8 lg:py-4">
          <div
            aria-hidden
            className="absolute w-[78%] max-w-[280px] aspect-[3/3.6] bg-[#2a3140] rotate-[-8deg] translate-y-3"
          />
          <div
            aria-hidden
            className="absolute w-[78%] max-w-[280px] aspect-[3/3.6] bg-[#1c222c] rotate-[6deg] translate-y-2"
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, rotate: 4, y: 16 }}
              animate={{ opacity: 1, rotate: 3, y: 0 }}
              exit={{ opacity: 0, rotate: -2, y: -10 }}
              transition={{ duration: 0.45 }}
              className="relative z-10 w-[82%] max-w-[300px] bg-white p-3 pb-14 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]"
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <p
                className="absolute bottom-4 left-0 right-0 text-center text-secondary text-2xl"
                style={{ fontFamily: '"Caveat", cursive' }}
              >
                {t.caption}
                <span className="inline-block ml-1 h-1.5 w-1.5 rounded-full bg-primary align-middle" />
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: quote */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.4 }}
            className="relative pl-10 lg:pl-12"
          >
            <div
              className="absolute left-0 top-0 bottom-16 flex items-center"
              aria-hidden
            >
              <span className="text-primary text-xs font-semibold uppercase tracking-[0.35em] [writing-mode:vertical-rl] rotate-180">
                {t.name}
              </span>
            </div>

            <p className="text-lg md:text-xl leading-relaxed text-white/90 max-w-md">
              &ldquo;
              <QuoteText quote={t.quote} highlights={t.highlights} />
              &rdquo;
            </p>

            <p className="mt-8 text-sm text-white/45">{t.role}</p>

            <div className="mt-8 inline-flex items-center gap-1 bg-primary/20 border border-primary/40 px-4 py-2.5 shadow-[0_0_30px_-8px_oklch(0.86_0.17_95/0.55)]">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
