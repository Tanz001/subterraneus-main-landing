import { useEffect, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Menu, Phone } from "lucide-react";
import logo from "@/assets/sub-logo.png";
import { company, nav } from "@/content/site";
import { useActiveSection } from "@/hooks/use-active-section";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Header() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (href: string) => {
    const isActive = active === href.slice(1);
    return `relative text-sm font-medium uppercase tracking-wider transition-colors ${
      isActive ? "text-primary" : "text-white/80 hover:text-primary"
    }`;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-b border-white/10 bg-secondary/95 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="container-tight flex h-24 items-center justify-between gap-6">
        <a href="#home" className="shrink-0 cursor-pointer" aria-label="Subterraneus home">
          <img src={logo} alt="" className="h-[4.75rem] w-auto object-contain" />
        </a>

        <LayoutGroup>
          <nav className="hidden items-center gap-6 xl:gap-7 lg:flex" aria-label="Primary">
            {nav.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  className={linkClass(l.href)}
                >
                  {l.label}
                  {isActive && !reduce && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                    />
                  )}
                  {isActive && reduce && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary" />
                  )}
                </a>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={company.phoneHref}
            className="inline-flex h-11 items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {company.phoneDisplay}
          </a>
          <a href="#contact" className="cta h-11 px-6">
            Get a quote
          </a>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="flex h-full !w-full max-w-none flex-col border-l border-white/10 bg-secondary p-0 text-white sm:!max-w-md [&>button]:text-white [&>button]:opacity-100"
          >
            <SheetHeader className="border-b border-white/10 px-6 py-8 pr-14 text-left">
              <SheetTitle className="font-display text-3xl text-white">Menu</SheetTitle>
              <SheetDescription className="text-pretty text-white/60">
                Underground construction across the Midwest.
              </SheetDescription>
            </SheetHeader>
            <nav className="flex flex-col px-6 py-2" aria-label="Mobile">
              {nav.map((l) => {
                const isActive = active === l.href.slice(1);
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-14 items-center border-b border-white/10 font-display text-2xl ${
                      isActive ? "text-primary" : "text-white"
                    }`}
                  >
                    {l.label}
                  </a>
                );
              })}
            </nav>
            <div className="mt-auto space-y-3 px-6 py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
              <a
                href={company.phoneHref}
                className="flex h-12 items-center gap-2 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-primary" aria-hidden />
                {company.phoneDisplay}
              </a>
              <a href="#contact" onClick={() => setOpen(false)} className="cta w-full">
                Get a quote
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
