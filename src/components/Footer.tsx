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
  "Flooring Installation",
  "Painting Services",
  "Drywall & Finishing",
  "Roofing",
  "General Renovations",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-gold-600/10">
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="container-max section-padding pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gold-gradient flex items-center justify-center font-display font-bold text-black text-base">
                HR
              </div>
              <div>
                <div className="font-display font-bold gold-text text-lg leading-tight">
                  HR General Services
                </div>
                <div className="text-[10px] tracking-[0.15em] text-gold-600 uppercase">
                  Construction & Remodeling
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium residential construction and remodeling services. Trusted
              by homeowners for quality craftsmanship and reliable service.
            </p>
            <div className="flex gap-3">
              {["Facebook", "Instagram", "Google"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-charcoal-50 border border-gold-600/10 flex items-center justify-center text-gray-500 hover:text-gold-500 hover:border-gold-500/30 transition-all duration-300 text-xs font-semibold"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-gold-500 transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-gold-500 transition-colors duration-300 text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                  Phone
                </p>
                <a
                  href="tel:+15551234567"
                  className="text-gray-300 hover:text-gold-500 transition-colors"
                >
                  (555) 123-4567
                </a>
              </li>
              <li>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                  Email
                </p>
                <a
                  href="mailto:info@hrgeneralservices.com"
                  className="text-gray-300 hover:text-gold-500 transition-colors"
                >
                  info@hrgeneralservices.com
                </a>
              </li>
              <li>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                  Service Area
                </p>
                <p className="text-gray-300">
                  Greater Metro Area &<br />
                  Surrounding Communities
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gold-600/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} HR General Services. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-gray-500 hover:text-gold-500 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gold-500 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
