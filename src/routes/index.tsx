import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { HeroSlider } from "@/components/site/HeroSlider";
import { About } from "@/components/site/About";
import { Stats } from "@/components/site/Stats";
import { Services } from "@/components/site/Services";
import { Projects } from "@/components/site/Projects";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Subterraneus — Precision Daylighting. Powerful Results." },
      {
        name: "description",
        content:
          "Hydro excavation and utility daylighting that expose underground infrastructure safely and precisely—before you dig.",
      },
      { property: "og:title", content: "Subterraneus — Precision Hydro Excavation & Daylighting" },
      {
        property: "og:description",
        content: "Know what's underground before you dig. Water + vacuum excavation for safer utility exposure.",
      },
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
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
