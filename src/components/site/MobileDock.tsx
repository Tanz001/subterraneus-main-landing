import { Phone } from "lucide-react";
import { company } from "@/content/site";
import { useActiveSection } from "@/hooks/use-active-section";

export function MobileDock() {
  const active = useActiveSection();

  if (active === "contact") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-secondary/95 backdrop-blur-xl lg:hidden">
      <div
        className="grid grid-cols-2"
        style={{ paddingBottom: "max(0.25rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href={company.phoneHref}
          className="inline-flex h-14 items-center justify-center gap-2 text-sm font-semibold text-white transition-colors hover:bg-white/5"
        >
          <Phone className="h-4 w-4 text-primary" aria-hidden />
          Call
        </a>
        <a
          href="#contact"
          className="inline-flex h-14 items-center justify-center bg-primary text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Get a quote
        </a>
      </div>
    </div>
  );
}
