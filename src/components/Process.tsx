"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    num: "01",
    title: "Consultation",
    description:
      "Tell us what you're dreaming of. We visit your home, listen to your goals, and help you see what's possible.",
  },
  {
    num: "02",
    title: "Estimate",
    description:
      "Receive a detailed, line-by-line quote with clear scope, materials, timeline, and pricing. No hidden fees.",
  },
  {
    num: "03",
    title: "Build & Remodel",
    description:
      "Our crew gets to work — keeping you updated, the site clean, and the project on schedule every step of the way.",
  },
  {
    num: "04",
    title: "Final Walkthrough",
    description:
      "We walk through every detail together. You don't sign off until you're completely satisfied with the result.",
  },
];

export default function Process() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-max relative z-10">
        <SectionHeading
          label="How It Works"
          title="Four steps. Zero surprises."
          description="We've simplified the remodeling process so you can focus on the exciting part — watching your home transform."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <AnimateOnScroll key={step.num} delay={index * 0.12}>
              <div className="relative group">
                {/* Connector line on desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-5 left-[calc(50%+24px)] w-[calc(100%-48px)] h-px bg-gradient-to-r from-gold-600/20 to-transparent" />
                )}

                {/* Step number */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center text-charcoal text-xs font-bold shadow-gold-sm">
                    {step.num}
                  </div>
                  <div className="divider-gold flex-1 opacity-30 lg:hidden" />
                </div>

                <h3 className="text-white font-semibold text-base mb-2">
                  {step.title}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
