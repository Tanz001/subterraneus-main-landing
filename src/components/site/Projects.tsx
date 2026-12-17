import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import locator from "@/assets/site/work-7242.webp";
import excavator from "@/assets/site/work-7400.webp";
import fleet from "@/assets/site/work-7389.webp";
import plow from "@/assets/site/work-16498.webp";
import yard from "@/assets/site/work-15178.webp";
import crew from "@/assets/site/work-12577.webp";

const photos = [
  {
    src: excavator,
    label: "Curb excavation",
    alt: "Excavator pulling soil at a curb, with a red dump trailer and an Edge Broadband truck behind it",
    wide: true,
  },
  {
    src: locator,
    label: "Utility locating",
    alt: "A technician walking a utility locator along a residential sidewalk",
    wide: false,
  },
  {
    src: plow,
    label: "Plow work",
    alt: "A crew member guiding a plow blade at the edge of a street",
    wide: false,
  },
  {
    src: fleet,
    label: "Neighborhood build",
    alt: "Excavator, drill, and support trucks staged for a neighborhood build",
    wide: false,
  },
  {
    src: yard,
    label: "Yard restoration",
    alt: "A crew member restoring a yard beside a utility work sign",
    wide: false,
  },
  {
    src: crew,
    label: "The crew",
    alt: "Subterraneus crew in front of a marked company truck",
    wide: true,
  },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : photos[active];

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setActive((i) => (i === null ? 0 : (i + 1) % photos.length));
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActive((i) => (i === null ? 0 : (i - 1 + photos.length) % photos.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const step = (dir: number) => {
    setActive((i) => {
      if (i === null) return 0;
      return (i + dir + photos.length) % photos.length;
    });
  };

  return (
    <section id="gallery" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-tight">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-lg font-display text-4xl leading-[1.08] sm:text-5xl">
            Jobs in the ground, and the yards put back.
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            A selection from telecom, underground, and utility work across the Midwest. Open a
            photo, then use the arrows or the thumbnail strip.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-2 md:grid-cols-4">
          {photos.map((photo, i) => (
            <button
              key={photo.alt}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View larger photo: ${photo.alt}`}
              className={`group relative cursor-pointer overflow-hidden bg-muted text-left ${
                photo.wide ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"
              }`}
            >
              <img
                src={photo.src}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                loading="lazy"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4 text-left font-display text-lg text-white opacity-100 transition duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                {photo.label}
              </span>
            </button>
          ))}
        </div>
        <p className="mt-6 text-[15px]">
          <a
            href="https://www.subterraneus.net/gallery"
            className="underline underline-offset-4 hover:text-foreground/70"
          >
            Open the full gallery
          </a>
        </p>
      </div>

      <Dialog open={current !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-5xl gap-4 border-foreground/10 bg-background p-4 pt-12 sm:rounded-none">
          {current && active !== null && (
            <>
              <DialogTitle className="sr-only">{current.alt}</DialogTitle>
              <div className="relative bg-muted">
                <img
                  src={current.src}
                  alt={current.alt}
                  className="max-h-[68vh] w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center bg-secondary text-white hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center bg-secondary text-white hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="flex items-start justify-between gap-4">
                <p className="text-[15px] leading-relaxed text-muted-foreground">{current.alt}</p>
                <p className="shrink-0 font-display text-sm">
                  {active + 1} / {photos.length}
                </p>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Photo thumbnails">
                {photos.map((photo, i) => (
                  <button
                    key={photo.alt}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={photo.label}
                    aria-current={i === active ? "true" : undefined}
                    className={`h-16 w-24 shrink-0 cursor-pointer overflow-hidden border-2 ${
                      i === active ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={photo.src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
