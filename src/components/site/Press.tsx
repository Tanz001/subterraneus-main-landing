import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { articles, type Article } from "@/content/site";
import drill from "@/assets/site/press-global-trenchless.jpg";
import crew from "@/assets/site/press-street-insider.png";
import operator from "@/assets/site/press-dig-different.jpg";
import siBanner from "@/assets/site/badge-si-banner.png";
import siLaurel from "@/assets/site/badge-si-laurel.png";

const streetInsider = articles.find((a) => a.publication === "Street Insider");

const ease = [0.22, 1, 0.36, 1] as const;
const images: Record<Article["image"], string> = { drill, crew, operator };

export function Press() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.clientWidth + 16), behavior: reduce ? "auto" : "smooth" });
  };

  const scrollable = !(edges.start && edges.end);

  return (
    <section
      id="press"
      aria-labelledby="press-title"
      className="scroll-mt-24 bg-primary py-14 text-primary-foreground lg:py-16"
    >
      <div className="container-tight">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary-foreground/70">
              As seen in
            </p>
            <h2 id="press-title" className="mt-2 font-display text-3xl leading-none sm:text-4xl">
              In the press
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {streetInsider && (
              <a
                href={streetInsider.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-wrap items-center gap-3"
                aria-label="As seen on Street Insider"
              >
                <img
                  src={siLaurel}
                  alt=""
                  className="h-11 w-auto object-contain sm:h-12"
                />
                <img
                  src={siBanner}
                  alt=""
                  className="h-7 w-auto max-w-[9.5rem] object-contain sm:h-9 sm:max-w-none"
                />
              </a>
            )}
            {scrollable && (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  disabled={edges.start}
                  aria-label="Previous articles"
                  className="grid h-11 w-11 cursor-pointer place-items-center border border-primary-foreground/30 transition-colors hover:bg-primary-foreground hover:text-primary disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-primary-foreground"
                >
                  <ArrowLeft aria-hidden className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  disabled={edges.end}
                  aria-label="Next articles"
                  className="grid h-11 w-11 cursor-pointer place-items-center border border-primary-foreground/30 transition-colors hover:bg-primary-foreground hover:text-primary disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-primary-foreground"
                >
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        <ul
          ref={track}
          onScroll={measure}
          className="no-scrollbar -mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-1 lg:mx-0 lg:scroll-px-0 lg:px-0"
        >
          {articles.map((article, i) => (
            <motion.li
              key={article.href}
              className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: reduce ? 0 : Math.min(i, 3) * 0.08, ease }}
            >
              <PressCard article={article} isNew={i === 0} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PressCard({ article, isNew }: { article: Article; isNew: boolean }) {
  return (
    <a
      href={article.href}
      target="_blank"
      rel="noreferrer"
      className="group relative flex h-full gap-4 overflow-hidden bg-secondary p-3 text-secondary-foreground transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-offset-4 focus-visible:outline-secondary"
    >
      <div className="relative w-28 shrink-0 overflow-hidden sm:w-32">
        <img
          src={images[article.image]}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {isNew && (
          <span className="absolute left-0 top-0 bg-primary px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-foreground">
            New
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-1 pr-1">
        <p className="flex flex-wrap items-center gap-x-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span className="text-primary">{article.publication}</span>
          <span aria-hidden className="text-white/30">/</span>
          <time className="text-white/55">{article.date}</time>
        </p>
        <h3 className="mt-2 line-clamp-3 font-display text-lg leading-[1.15]">{article.title}</h3>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold uppercase tracking-wider text-white/70 transition-colors group-hover:text-primary">
          Read {article.kind.toLowerCase()}
          <ArrowUpRight
            aria-hidden
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>

      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-[width] duration-500 ease-out group-hover:w-full"
      />
    </a>
  );
}
