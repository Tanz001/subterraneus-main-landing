import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/sub-logo.jpeg";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#why", label: "Why Hydro" },
  { href: "#services", label: "Services" },
  { href: "#fleet", label: "Fleet" },
  { href: "#testimonials", label: "Clients" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-secondary/95 backdrop-blur-xl border-b border-white/10 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container-tight flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Subterraneus"
            className="h-14 w-auto rounded-sm"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium uppercase tracking-wider text-white/80 hover:text-primary transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+15732357828"
            className="flex items-center gap-2 text-sm font-medium text-white/80 hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            (573) 235-7828
          </a>
          <Button
            asChild
            variant="default"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-6 font-semibold tracking-wide"
          >
            <a href="#contact">SCHEDULE</a>
          </Button>
        </div>

        <button
          className="lg:hidden p-2 -mr-2 text-white"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-secondary border-t border-white/10 animate-fade-in">
          <div className="container-tight py-6 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold uppercase tracking-wider py-2 border-b border-white/10 text-white"
              >
                {l.label}
              </a>
            ))}
            <Button asChild className="bg-primary text-primary-foreground rounded-none mt-2">
              <a href="#contact" onClick={() => setOpen(false)}>
                SCHEDULE
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
