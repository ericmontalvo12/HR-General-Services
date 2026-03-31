"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";

const benefits = [
  {
    title: "Professional Workmanship",
    body: "Licensed, experienced crews who take pride in precision — no shortcuts, no callbacks.",
  },
  {
    title: "Honest Communication",
    body: "Transparent pricing, clear timelines, and weekly updates. You always know where things stand.",
  },
  {
    title: "On-Time Delivery",
    body: "98% of our projects finish on schedule. We respect your time — life doesn't pause for renovations.",
  },
  {
    title: "Clean Job Sites",
    body: "We clean up daily, not just at the end. Your home stays livable through the whole project.",
  },
  {
    title: "Residential Specialists",
    body: "Homes are all we do. We understand living spaces — not commercial buildings.",
  },
  {
    title: "Free Estimates",
    body: "Detailed, no-obligation quotes with clear line items. Know what you're paying before we start.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Ambient */}
      <div className="glow-orb w-[400px] h-[400px] top-1/3 -left-40 opacity-40" />
      <div className="glow-orb w-[400px] h-[400px] top-1/3 -right-40 opacity-40" />

      <div className="container-max relative z-10">
        <SectionHeading
          label="Why Us"
          title="The contractor you wish you'd found sooner."
          description="We built our reputation on doing what others promise but rarely deliver."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {benefits.map((b, i) => (
            <AnimateOnScroll key={b.title} delay={i * 0.07}>
              <div className="group flex gap-4 items-start">
                {/* Gold check diamond */}
                <div className="flex-shrink-0 mt-1 w-5 h-5 rotate-45 rounded-[4px] bg-gold-400/10 border border-accent flex items-center justify-center group-hover:bg-gold-400/20 group-hover:border-gold-400/25 transition-all duration-300">
                  <svg
                    className="w-2.5 h-2.5 text-gold-400 -rotate-45"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-body font-semibold text-[var(--text-primary)] mb-1 group-hover:text-gold-300 transition-colors duration-300">
                    {b.title}
                  </h3>
                  <p className="text-caption text-muted leading-relaxed">
                    {b.body}
                  </p>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
