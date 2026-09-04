import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import truck1 from "@/assets/truck1.jpeg";
import truck2 from "@/assets/truck2.jpeg";
import van from "@/assets/van.jpeg";
import van1 from "@/assets/van1.jpeg";
import poster from "@/assets/poster.jpeg";
import project2 from "@/assets/project-2.jpg";

const fleet = [
  { img: truck1, title: "Hydro Excavation Unit", tag: "Vacuum + Water" },
  { img: van1, title: "Service Fleet", tag: "Field Support" },
  { img: van, title: "Utility Response", tag: "Crew Ready" },
  { img: truck2, title: "HDD Equipment", tag: "Directional Drill" },
  { img: poster, title: "Night Operations", tag: "On Call" },
  { img: project2, title: "On-Site Excavation", tag: "Daylighting" },
];

export function Projects() {
  return (
    <section id="fleet" className="py-24 lg:py-32 bg-muted overflow-hidden">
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
                Equipment & Crew
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05]">
              Fleet built to
              <br />
              <span className="lime-strip">expose</span> with confidence.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Hydro vacs, service trucks, and directional drill support—ready for contractors,
            utilities, municipalities, and excavation teams.
          </p>
        </motion.div>
      </div>

      <div className="container-tight">
        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="-ml-6">
            {fleet.map((p, i) => (
              <CarouselItem key={i} className="pl-6 md:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="group relative aspect-[4/5] overflow-hidden bg-secondary"
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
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
