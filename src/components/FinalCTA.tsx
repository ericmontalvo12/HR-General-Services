"use client";

import AnimateOnScroll from "./AnimateOnScroll";

export default function FinalCTA() {
  return (
    <section className="relative py-20 px-5 sm:px-8 lg:px-10 overflow-hidden">
      <div className="container-max relative z-10">
        <AnimateOnScroll>
          <div className="relative rounded-3xl border border-accent bg-gradient-to-br from-gold-400/[0.04] via-transparent to-gold-400/[0.02] p-10 sm:p-16 text-center overflow-hidden">
            {/* Atmospheric glow */}
            <div className="glow-orb w-[500px] h-[300px] top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60" />

            {/* Top accent */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent" />

            <h2 className="font-display text-heading-1 font-semibold text-[var(--text-primary)] mb-4 relative z-10">
              Ready to love your home{" "}
              <span className="gold-text italic">again?</span>
            </h2>
            <p className="text-body text-muted max-w-lg mx-auto mb-9 leading-relaxed relative z-10">
              Get a free, no-obligation estimate. We&apos;ll visit your home,
              listen to your vision, and show you exactly what&apos;s possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center relative z-10">
              <a href="#contact" className="btn-gold px-9 py-3.5 text-body">
                Get Your Free Estimate
              </a>
              <a
                href="tel:+15551234567"
                className="btn-ghost px-9 py-3.5 text-body"
              >
                Call (555) 123‑4567
              </a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
