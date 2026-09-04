import logo from "@/assets/sub-logo.jpeg";

export function Footer() {
  return (
    <footer className="bg-black text-white/70">
      <div className="container-tight py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <img src={logo} alt="Subterraneus" className="h-16 w-auto rounded-sm" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Precision hydro excavation and utility daylighting. Know what&apos;s underground before
            you dig.
          </p>
        </div>
        <div>
          <div className="text-white text-xs uppercase tracking-widest font-semibold mb-4">
            Navigate
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#about" className="hover:text-primary">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-primary">
                Services
              </a>
            </li>
            <li>
              <a href="#fleet" className="hover:text-primary">
                Fleet
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-primary">
                Clients
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-primary">
                FAQ
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-primary">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-white text-xs uppercase tracking-widest font-semibold mb-4">
            Contact
          </div>
          <ul className="space-y-2 text-sm">
            <li>Janesville, WI</li>
            <li>(608) 555-0123</li>
            <li>hello@subterraneus.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-tight py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Subterraneus Inc. All rights reserved.</div>
          <div className="italic">Qui vivunt sub terra.</div>
        </div>
      </div>
    </footer>
  );
}
