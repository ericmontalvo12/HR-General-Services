"use client";

const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const svc = [
  "Kitchen Remodeling",
  "Bathroom Remodeling",
  "Flooring",
  "Interior Painting",
  "Drywall & Finishing",
  "Trim & Millwork",
  "Basement Finishing",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-subtle">
      <div className="container-max py-16 px-5 sm:px-8 lg:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 rounded-lg bg-gold-shine bg-[length:200%_auto] flex items-center justify-center font-display font-bold text-surface text-[11px]">
                HR
              </span>
              <span className="text-caption font-semibold text-[var(--text-primary)]">
                HR General Services
              </span>
            </div>
            <p className="text-caption text-faint leading-relaxed mb-5 max-w-[220px]">
              Premium interior remodeling. Quality you can see, service you can trust.
            </p>
            <div className="flex gap-2">
              {["Fb", "Ig", "G"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-7 h-7 rounded-md bg-white/[0.03] border border-subtle flex items-center justify-center text-[9px] font-semibold text-faint hover:text-gold-400 hover:border-accent transition-all duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-micro font-semibold text-muted uppercase tracking-[0.14em] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-caption text-faint hover:text-[var(--text-primary)] transition-colors duration-200">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-micro font-semibold text-muted uppercase tracking-[0.14em] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {svc.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-caption text-faint hover:text-[var(--text-primary)] transition-colors duration-200">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-micro font-semibold text-muted uppercase tracking-[0.14em] mb-4">
              Contact
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-micro text-faint uppercase tracking-wider mb-0.5">Phone</p>
                <a href="tel:+15551234567" className="text-caption text-muted hover:text-[var(--text-primary)] transition-colors">
                  (555) 123-4567
                </a>
              </div>
              <div>
                <p className="text-micro text-faint uppercase tracking-wider mb-0.5">Email</p>
                <a href="mailto:info@hrgeneralservices.com" className="text-caption text-muted hover:text-[var(--text-primary)] transition-colors">
                  info@hrgeneralservices.com
                </a>
              </div>
              <div>
                <p className="text-micro text-faint uppercase tracking-wider mb-0.5">Area</p>
                <p className="text-caption text-muted">Greater Metro Area</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-subtle flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-micro text-faint">
            &copy; {new Date().getFullYear()} HR General Services. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-micro text-faint hover:text-muted transition-colors">Privacy</a>
            <a href="#" className="text-micro text-faint hover:text-muted transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
