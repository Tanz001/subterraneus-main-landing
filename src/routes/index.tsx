import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { HeroSlider } from "@/components/site/HeroSlider";
import { Stats } from "@/components/site/Stats";
import { About } from "@/components/site/About";
import { Clients } from "@/components/site/Clients";
import { Press } from "@/components/site/Press";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Gallery } from "@/components/site/Projects";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { MobileDock } from "@/components/site/MobileDock";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Subterraneus Inc — Telecom & Underground Construction" },
      {
        name: "description",
        content:
          "Subterraneus Inc builds telecom and underground infrastructure from Janesville, Wisconsin, serving Wisconsin, Minnesota, Missouri, North Dakota, and Michigan.",
      },
      { property: "og:title", content: "Subterraneus Inc — Telecom & Underground Construction" },
      {
        property: "og:description",
        content:
          "Directional drilling, service drops, outside plant, and hydro excavation for ISPs and utilities across the Midwest.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background pb-16 text-foreground lg:pb-0">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSlider />
        <Stats />
        <About />
        <Clients />
        <Services />
        <Process />
        <Gallery />
        <FAQ />
        <Press />
        <Contact />
      </main>
      <Footer />
      <MobileDock />
    </div>
  );
}
