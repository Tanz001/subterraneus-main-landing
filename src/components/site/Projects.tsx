import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import hero1 from "@/assets/hero-1.jpg";
import hero3 from "@/assets/hero-3.jpg";

const projects = [
  { img: project3, title: "Residential Vault Install", tag: "Janesville, WI" },
  { img: project4, title: "Excavator Mobilization", tag: "Madison, WI" },
  { img: project1, title: "Telecom Service Drop", tag: "Rochester, MN" },
  { img: hero3, title: "Fiber Cable Installation", tag: "Eau Claire, WI" },
  { img: project2, title: "Hydro-Excavation Project", tag: "St. Louis, MO" },
  { img: hero1, title: "JCB Trench Excavation", tag: "Fargo, ND" },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 bg-background overflow-hidden">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-primary" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Featured Work
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05]">
              Projects across<br />the <span className="lime-strip">Midwest</span>.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            A look at recent work — from residential service drops to large-scale OSP builds for
            major industry leaders.
          </p>
        </motion.div>
      </div>

      <div className="container-tight">
        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full"
        >
          <CarouselContent className="-ml-6">
            {projects.map((p, i) => (
              <CarouselItem key={i} className="pl-6 md:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="group relative aspect-[4/5] overflow-hidden bg-muted"
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="text-primary text-xs font-semibold uppercase tracking-widest">
                      {p.tag}
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase mt-2 leading-tight">
                      {p.title}
                    </h3>
                    <div className="mt-4 h-0.5 w-0 bg-primary transition-all duration-500 group-hover:w-16" />
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-10 flex items-center gap-3 justify-end">
            <CarouselPrevious className="static translate-y-0 h-12 w-12 rounded-none border-foreground/20 hover:bg-primary hover:text-primary-foreground hover:border-primary" />
            <CarouselNext className="static translate-y-0 h-12 w-12 rounded-none border-foreground/20 hover:bg-primary hover:text-primary-foreground hover:border-primary" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
