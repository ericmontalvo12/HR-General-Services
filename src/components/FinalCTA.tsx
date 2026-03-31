"use client";

import AnimateOnScroll from "./AnimateOnScroll";

export default function FinalCTA() {
  return (
    <section className="relative py-20 px-5 sm:px-8 lg:px-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(212,168,67,0.06),transparent)]" />

      <div className="container-max relative z-10">
        <AnimateOnScroll>
          <div className="card-glass border-gold-500/10 rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden">
            {/* Top gold line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

            <h2 className="font-display text-display-sm sm:text-display-md font-bold text-white mb-4">
              Ready to love your home again?
            </h2>
            <p className="text-neutral-400 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Get a free, no-obligation estimate. We'll visit your home,
              listen to your vision, and show you exactly what's possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#contact" className="btn-primary px-8 py-3.5 text-sm">
                Get Your Free Estimate
              </a>
              <a href="tel:+15551234567" className="btn-outline px-8 py-3.5 text-sm">
                Call (555) 123-4567
              </a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
