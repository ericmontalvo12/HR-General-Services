"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";

const reviews = [
  {
    name: "Maria & David Thompson",
    project: "Kitchen Remodel",
    initials: "MT",
    text: "Our kitchen was stuck in the '90s. HR General Services gave us a space that looks like it belongs in a magazine — and they finished two days early. Genuinely the best contractor experience we've ever had.",
  },
  {
    name: "James Rodriguez",
    project: "Bathroom Renovation",
    initials: "JR",
    text: "From the first consultation to the final walkthrough, everything was seamless. They kept us informed every single day and the craftsmanship is flawless. Our bathroom is now the best room in the house.",
  },
  {
    name: "Sarah & Michael Chen",
    project: "Whole-Home Remodel",
    initials: "SC",
    text: "We trusted them with a full renovation and they exceeded every expectation. Communication was incredible, the crew was respectful, and the result is stunning. Worth every penny.",
  },
  {
    name: "Linda Patterson",
    project: "Flooring & Painting",
    initials: "LP",
    text: "They replaced all our flooring and repainted the entire interior in under two weeks. Courteous team, spotless job site, outstanding quality, fair pricing. What more could you ask for?",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const go = useCallback(
    (dir: 1 | -1) =>
      setIdx((c) => (c + dir + reviews.length) % reviews.length),
    []
  );

  // Auto-advance
  useEffect(() => {
    const t = setInterval(() => go(1), 8000);
    return () => clearInterval(t);
  }, [go]);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface-50/20 to-surface" />

      <div className="container-max relative z-10">
        <SectionHeading
          label="Testimonials"
          title="Homeowners don't hold back."
          description="Don't take our word for it — hear from families who trusted us with their biggest investment."
        />

        <AnimateOnScroll className="max-w-3xl mx-auto">
          <div className="card p-8 sm:p-12 relative overflow-hidden">
            {/* Top accent */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

            {/* Large decorative quote mark */}
            <span className="absolute top-4 left-6 font-display text-[7rem] leading-none text-gold-400/[0.05] select-none pointer-events-none">
              &ldquo;
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-center relative z-10"
              >
                <p className="text-gold-400 text-caption mb-6">★★★★★</p>

                <blockquote className="text-body-lg text-[var(--text-primary)]/90 leading-relaxed mb-8 font-display italic">
                  &ldquo;{reviews[idx].text}&rdquo;
                </blockquote>

                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-gold-matte flex items-center justify-center text-surface text-micro font-bold mb-2.5">
                    {reviews[idx].initials}
                  </div>
                  <p className="text-body font-semibold text-[var(--text-primary)]">
                    {reviews[idx].name}
                  </p>
                  <p className="text-caption text-gold-500/60 mt-0.5">
                    {reviews[idx].project}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-3 mt-10 relative z-10">
              <button
                onClick={() => go(-1)}
                className="w-8 h-8 rounded-lg border border-subtle flex items-center justify-center text-faint hover:text-[var(--text-primary)] hover:border-white/10 transition-all"
                aria-label="Previous"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="flex gap-1.5">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`h-1 rounded-full transition-all duration-400 ${
                      i === idx
                        ? "w-6 bg-gold-400"
                        : "w-1.5 bg-white/[0.08] hover:bg-white/[0.15]"
                    }`}
                    aria-label={`Review ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => go(1)}
                className="w-8 h-8 rounded-lg border border-subtle flex items-center justify-center text-faint hover:text-[var(--text-primary)] hover:border-white/10 transition-all"
                aria-label="Next"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
