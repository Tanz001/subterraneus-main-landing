import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/content/site";

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-foreground/10 py-20 lg:py-28">
      <div className="container-tight grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="font-display text-4xl leading-[1.08] sm:text-5xl">
            Frequently asked Questions
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            We specialize in telecom and underground construction, including fiber installation,
            conduit placement, trenching, plowing, utility infrastructure, and ISP support services.
          </p>
          <a href="#contact" className="cta mt-8">
            Ask the office
          </a>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0" className="lg:col-span-8">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-b border-foreground/15">
              <AccordionTrigger className="py-5 text-left font-display text-xl font-medium hover:text-primary hover:no-underline sm:text-2xl [&_svg]:h-5 [&_svg]:w-5 [&_svg]:text-primary">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl pb-5 text-base leading-relaxed text-foreground/80">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
