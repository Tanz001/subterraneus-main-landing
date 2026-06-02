import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { HeroSlider } from "@/components/site/HeroSlider";
import { About } from "@/components/site/About";
import { Stats } from "@/components/site/Stats";
import { Services } from "@/components/site/Services";
import { Projects } from "@/components/site/Projects";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Subterraneus Inc — Underground Construction & Telecom Across the Midwest" },
      { name: "description", content: "People-focused horizontal directional drilling, OSP construction, service installation and hydro-excavation across WI, MN, MO and ND." },
      { property: "og:title", content: "Subterraneus Inc — Underground Construction & Telecom" },
      { property: "og:description", content: "Underground construction and telecom infrastructure across the Midwest. Janesville, WI." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <HeroSlider />
        <About />
        <Stats />
        <Services />
        <Projects />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
