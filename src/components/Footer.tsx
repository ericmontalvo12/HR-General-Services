"use client";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const serviceLinks = [
  "Kitchen Remodeling",
  "Bathroom Remodeling",
  "Flooring",
  "Painting",
  "Drywall & Finishing",
  "Roofing",
  "General Renovations",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04]">
      <div className="container-max py-16 px-5 sm:px-8 lg:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gold-gradient flex items-center justify-center font-display font-bold text-charcoal text-[11px]">
                HR
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-tight">
                  HR General Services
                </p>
                <p className="text-[9px] tracking-[0.1em] text-neutral-600 uppercase">
                  Construction & Remodeling
                </p>
              </div>
            </div>
            <p className="text-neutral-500 text-xs leading-relaxed mb-5 max-w-[240px]">
              Premium residential construction and remodeling. Trusted by
              homeowners for quality craftsmanship and honest service.
            </p>
            <div className="flex gap-2">
              {["Fb", "Ig", "G"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-7 h-7 rounded-md bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-neutral-600 text-[9px] font-semibold hover:text-gold-500 hover:border-gold-500/20 transition-all duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-[0.12em] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-neutral-500 text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-[0.12em] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-neutral-500 text-sm hover:text-white transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-[0.12em] mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-neutral-600 text-[10px] uppercase tracking-wider mb-0.5">Phone</p>
                <a href="tel:+15551234567" className="text-neutral-400 hover:text-white transition-colors">
                  (555) 123-4567
                </a>
              </div>
              <div>
                <p className="text-neutral-600 text-[10px] uppercase tracking-wider mb-0.5">Email</p>
                <a href="mailto:info@hrgeneralservices.com" className="text-neutral-400 hover:text-white transition-colors">
                  info@hrgeneralservices.com
                </a>
              </div>
              <div>
                <p className="text-neutral-600 text-[10px] uppercase tracking-wider mb-0.5">Service Area</p>
                <p className="text-neutral-400">Greater Metro Area</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-neutral-600 text-xs">
            &copy; {new Date().getFullYear()} HR General Services. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs">
            <a href="#" className="text-neutral-600 hover:text-neutral-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-neutral-600 hover:text-neutral-400 transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
