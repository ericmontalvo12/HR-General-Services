"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/80 backdrop-blur-xl border-b border-white/[0.04] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-max flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-lg bg-gold-gradient flex items-center justify-center font-display font-bold text-charcoal text-sm tracking-tight shadow-gold-sm">
            HR
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-semibold text-white leading-tight tracking-tight">
              HR General Services
            </span>
            <span className="text-[9px] tracking-[0.12em] text-neutral-500 uppercase leading-tight">
              Construction & Remodeling
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-[13px] font-medium text-neutral-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/[0.04]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+15551234567"
            className="text-[13px] font-medium text-neutral-400 hover:text-white transition-colors px-4 py-2"
          >
            (555) 123-4567
          </a>
          <a href="#contact" className="btn-primary text-xs px-5 py-2.5">
            Free Estimate
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-neutral-400 hover:text-white p-2 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <HiOutlineXMark size={22} />
          ) : (
            <HiOutlineBars3 size={22} />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-charcoal/95 backdrop-blur-2xl border-t border-white/[0.04]"
          >
            <div className="container-max py-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-neutral-300 hover:text-white transition-colors py-3 px-3 rounded-lg hover:bg-white/[0.04] text-[15px]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 mt-2 border-t border-white/[0.06]">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary text-center w-full"
                >
                  Get Free Estimate
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
