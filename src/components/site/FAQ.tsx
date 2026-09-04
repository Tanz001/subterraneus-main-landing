import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is hydro excavation / daylighting?",
    a: "Hydro excavation uses high-pressure water to break up soil and a powerful vacuum to remove it. Daylighting means exposing underground utilities so crews can see exactly what's there before digging, boring, or trenching.",
  },
  {
    q: "When should I use hydro excavation instead of mechanical digging?",
    a: "Choose hydro excavation around live utilities, in congested corridors, near sensitive infrastructure, or anywhere mechanical excavators and backhoes raise strike risk. It's the safer, more precise option when visibility matters.",
  },
  {
    q: "Do you support HDD and directional drilling projects?",
    a: "Yes. We provide daylighting and potholing at crossings, bore paths, and tie-ins so drill crews can identify existing utilities and cross them safely.",
  },
  {
    q: "What utilities can you expose?",
    a: "Gas, electric, fiber, water, sewer, and other underground infrastructure—at critical crossings, work zones, poles, structures, and emergency conflict locations.",
  },
  {
    q: "Can you respond when a project hits an unexpected utility conflict?",
    a: "Absolutely. Our emergency utility exposure service rapidly daylights infrastructure when unexpected conditions stop work, so your crew can get moving again with confidence.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-background">
      <div className="container-tight grid lg:grid-cols-[1fr_1.5fr] gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-12 bg-primary" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              FAQ
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase leading-[1.05]">
            Questions
            <br />
            before you
            <br />
            <span className="lime-strip">dig.</span>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Don&apos;t see your question? Reach out—we&apos;ll help you plan the right daylighting
            approach.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-foreground/15 py-2"
              >
                <AccordionTrigger className="text-left font-display uppercase text-lg lg:text-xl font-semibold hover:no-underline hover:text-primary tracking-wide">
                  <span className="flex items-center gap-4">
                    <span className="text-primary text-sm font-mono">0{i + 1}</span>
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pl-10">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
