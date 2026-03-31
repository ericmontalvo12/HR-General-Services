"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    num: "01",
    title: "Consultation",
    body: "Tell us what you're dreaming of. We visit your home, listen to your goals, and map out what's possible.",
  },
  {
    num: "02",
    title: "Estimate",
    body: "Receive a detailed, line-by-line quote — clear scope, materials, timeline, and pricing. No hidden fees.",
  },
  {
    num: "03",
    title: "Build & Remodel",
    body: "Our crew gets to work — keeping you updated, the site clean, and the project on schedule every day.",
  },
  {
    num: "04",
    title: "Final Walkthrough",
    body: "We walk through every detail together. You don't sign off until you're completely satisfied.",
  },
];

export default function Process() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-max relative z-10">
        <SectionHeading
          label="How It Works"
          title="Four steps. Zero surprises."
          description="We've streamlined the remodeling process so you can focus on the exciting part — watching your home transform."
        />

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {/* Horizontal connector line */}
          <div className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-gold-600/15 to-transparent" />

          {steps.map((s, i) => (
            <AnimateOnScroll key={s.num} delay={i * 0.1}>
              <div className="relative">
                {/* Number badge */}
                <div className="w-10 h-10 rounded-xl bg-gold-shine bg-[length:200%_auto] flex items-center justify-center text-surface text-micro font-bold shadow-glow-sm mb-5 relative z-10">
                  {s.num}
                </div>

                <h3 className="text-body font-semibold text-[var(--text-primary)] mb-2">
                  {s.title}
                </h3>
                <p className="text-caption text-muted leading-relaxed">
                  {s.body}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
