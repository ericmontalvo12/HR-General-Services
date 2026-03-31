"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import { HiStar, HiChevronLeft, HiChevronRight } from "react-icons/hi";

const testimonials = [
  {
    name: "Maria & David Thompson",
    project: "Kitchen Remodel",
    text: "HR General Services completely transformed our outdated kitchen into a modern masterpiece. The team was professional, respectful of our home, and the attention to detail was incredible. We couldn't be happier with the results — it feels like a brand new house!",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    project: "Bathroom Renovation",
    text: "From the initial consultation to the final walkthrough, the experience was seamless. They kept us informed every step of the way and finished on time. Our new bathroom looks like something out of a magazine. Highly recommend!",
    rating: 5,
  },
  {
    name: "Sarah & Michael Chen",
    project: "Whole-Home Remodel",
    text: "We hired HR General Services for a complete home renovation and they exceeded every expectation. The craftsmanship is outstanding, the communication was excellent, and they truly treated our home like their own. Best investment we've ever made.",
    rating: 5,
  },
  {
    name: "Linda Patterson",
    project: "Flooring & Painting",
    text: "They replaced all our flooring and repainted the entire interior. The team was courteous, kept the work area spotless, and the final result is absolutely beautiful. Fair pricing and exceptional quality — what more could you ask for?",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-100/20 to-charcoal" />

      <div className="container-max relative z-10">
        <SectionHeading
          subtitle="Testimonials"
          title="What Homeowners Say"
          description="Don't just take our word for it — hear from the homeowners who trusted us with their most important investment."
        />

        <AnimateOnScroll className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Quote mark */}
            <div className="absolute -top-4 left-8 text-gold-500/10 text-[120px] font-display leading-none select-none">
              &ldquo;
            </div>

            <div className="card-dark p-8 md:p-12 relative overflow-hidden">
              {/* Gold accent line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="text-center"
                >
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {Array.from({ length: testimonials[current].rating }).map(
                      (_, i) => (
                        <HiStar key={i} className="w-5 h-5 text-gold-500" />
                      )
                    )}
                  </div>

                  {/* Text */}
                  <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8 italic">
                    &ldquo;{testimonials[current].text}&rdquo;
                  </p>

                  {/* Author */}
                  <div>
                    <p className="text-white font-semibold text-lg">
                      {testimonials[current].name}
                    </p>
                    <p className="text-gold-500 text-sm mt-1">
                      {testimonials[current].project}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex justify-center items-center gap-4 mt-10">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full border border-gold-600/20 flex items-center justify-center text-gold-500 hover:bg-gold-500/10 hover:border-gold-500/40 transition-all duration-300"
                  aria-label="Previous testimonial"
                >
                  <HiChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === current
                          ? "w-8 bg-gold-500"
                          : "w-2 bg-gold-600/30 hover:bg-gold-600/50"
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full border border-gold-600/20 flex items-center justify-center text-gold-500 hover:bg-gold-500/10 hover:border-gold-500/40 transition-all duration-300"
                  aria-label="Next testimonial"
                >
                  <HiChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
