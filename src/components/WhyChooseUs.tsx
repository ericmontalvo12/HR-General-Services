"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import { HiOutlineCheck } from "react-icons/hi2";

const benefits = [
  {
    title: "Professional Workmanship",
    description:
      "Licensed, experienced crews who take pride in precision — no shortcuts, no callbacks.",
  },
  {
    title: "Honest Communication",
    description:
      "Transparent pricing, clear timelines, and weekly updates. You always know where your project stands.",
  },
  {
    title: "On-Time Delivery",
    description:
      "98% of our projects finish on schedule. We respect your time because we know life doesn't pause for renovations.",
  },
  {
    title: "Clean Job Sites",
    description:
      "We clean up daily — not just at the end. Your home stays livable throughout the project.",
  },
  {
    title: "Residential Specialists",
    description:
      "Homes are all we do. We understand the nuances of living spaces — not commercial buildings.",
  },
  {
    title: "Free Estimates",
    description:
      "Detailed, no-obligation quotes with clear line items. Know exactly what you're paying for before we start.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-max relative z-10">
        <SectionHeading
          label="Why Us"
          title="The kind of contractor you wish you'd found sooner."
          description="We've built our reputation on doing what others promise but rarely deliver."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {benefits.map((benefit, index) => (
            <AnimateOnScroll key={benefit.title} delay={index * 0.08}>
              <div className="group">
                <div className="flex items-start gap-3.5">
                  <div className="flex-shrink-0 mt-0.5 w-6 h-6 rounded-md bg-gold-500/10 border border-gold-600/15 flex items-center justify-center group-hover:bg-gold-500/20 group-hover:border-gold-500/30 transition-all duration-300">
                    <HiOutlineCheck className="w-3.5 h-3.5 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-[15px] mb-1.5 group-hover:text-gold-400 transition-colors duration-300">
                      {benefit.title}
                    </h3>
                    <p className="text-neutral-500 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
