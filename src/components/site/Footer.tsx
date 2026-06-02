import logo from "@/assets/logo.png.asset.json";

export function Footer() {
  return (
    <footer className="bg-black text-white/70">
      <div className="container-tight py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <img src={logo.url} alt="Subterraneus" className="h-14 w-auto invert-0 brightness-200" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            People-focused underground construction since 2017. Serving Wisconsin, Minnesota, Missouri
            and North Dakota.
          </p>
        </div>
        <div>
          <div className="text-white text-xs uppercase tracking-widest font-semibold mb-4">Navigate</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#about" className="hover:text-primary">About</a></li>
            <li><a href="#services" className="hover:text-primary">Services</a></li>
            <li><a href="#projects" className="hover:text-primary">Projects</a></li>
            <li><a href="#faq" className="hover:text-primary">FAQ</a></li>
            <li><a href="#contact" className="hover:text-primary">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="text-white text-xs uppercase tracking-widest font-semibold mb-4">Contact</div>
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
