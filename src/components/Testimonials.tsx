"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

const testimonials = [
  {
    name: "Maria & David Thompson",
    project: "Kitchen Remodel",
    text: "Our kitchen was stuck in the '90s. HR General Services gave us a space that looks like it belongs in a magazine — and they finished two days early. Genuinely the best contractor experience we've ever had.",
    initials: "MT",
  },
  {
    name: "James Rodriguez",
    project: "Bathroom Renovation",
    text: "From the first consultation to the final walkthrough, everything was seamless. They kept us informed every single day and the craftsmanship is flawless. Our new bathroom is the best room in the house.",
    initials: "JR",
  },
  {
    name: "Sarah & Michael Chen",
    project: "Whole-Home Remodel",
    text: "We trusted them with a full renovation and they exceeded every expectation. The communication was incredible, the crew was respectful, and the result is stunning. Worth every penny.",
    initials: "SC",
  },
  {
    name: "Linda Patterson",
    project: "Flooring & Painting",
    text: "They replaced all our flooring and repainted the entire interior in under two weeks. The team was courteous, kept everything spotless, and the quality is outstanding. Fair pricing too.",
    initials: "LP",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-50/20 to-charcoal" />

      <div className="container-max relative z-10">
        <SectionHeading
          label="Testimonials"
          title="Homeowners don't hold back."
          description="Don't take our word for it — hear from the families who trusted us with their biggest investment."
        />

        <AnimateOnScroll className="max-w-3xl mx-auto">
          <div className="card-glass p-8 sm:p-10 relative">
            {/* Gold top accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="text-center"
              >
                {/* Stars */}
                <div className="flex justify-center gap-0.5 mb-6 text-gold-500 text-sm">
                  {"★★★★★"}
                </div>

                {/* Quote */}
                <p className="text-neutral-300 text-base sm:text-lg leading-relaxed mb-8">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center text-charcoal text-xs font-bold mb-3">
                    {testimonials[current].initials}
                  </div>
                  <p className="text-white font-semibold text-sm">
                    {testimonials[current].name}
                  </p>
                  <p className="text-gold-500/70 text-xs mt-0.5">
                    {testimonials[current].project}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Nav */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-neutral-500 hover:text-white hover:border-white/20 transition-all duration-200"
                aria-label="Previous"
              >
                <HiChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === current
                        ? "w-6 bg-gold-500"
                        : "w-1.5 bg-white/10 hover:bg-white/20"
                    }`}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-neutral-500 hover:text-white hover:border-white/20 transition-all duration-200"
                aria-label="Next"
              >
                <HiChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
