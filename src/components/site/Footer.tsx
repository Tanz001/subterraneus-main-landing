import { ArrowUp } from "lucide-react";
import logo from "@/assets/sub-logo.png";
import { company, nav } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-tight grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <img src={logo} alt="Subterraneus" className="h-28 w-auto object-contain" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/75">
            Subterraneus Inc, Janesville, WI. Serving communities across Wisconsin, Minnesota,
            Missouri, and North Dakota with unparalleled safety, precision, and professionalism.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-[15px] text-white/55">Pages</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-[15px] text-white/55">Contact</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li>{company.place}</li>
            <li>
              <a href={company.phoneHref} className="transition-colors hover:text-primary">
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="break-all transition-colors hover:text-primary">
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-tight flex flex-wrap items-center justify-between gap-3 py-5 text-[13px] text-white/55">
          <p>Copyright © All rights reserved - Subterraneus Inc | {new Date().getFullYear()}</p>
          <a
            href="#home"
            className="inline-flex h-11 items-center gap-2 text-white/80 transition-colors hover:text-primary"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
