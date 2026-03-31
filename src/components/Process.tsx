"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineCalculator,
  HiOutlineWrenchScrewdriver,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

const steps = [
  {
    icon: HiOutlineChatBubbleLeftRight,
    step: "01",
    title: "Consultation",
    description:
      "We start with a free consultation to understand your vision, needs, and budget for your home project.",
  },
  {
    icon: HiOutlineCalculator,
    step: "02",
    title: "Estimate",
    description:
      "Receive a detailed, transparent estimate with clear scope, timeline, and pricing — no surprises.",
  },
  {
    icon: HiOutlineWrenchScrewdriver,
    step: "03",
    title: "Build & Remodel",
    description:
      "Our skilled team gets to work, keeping you informed with regular updates and maintaining a clean site.",
  },
  {
    icon: HiOutlineCheckCircle,
    step: "04",
    title: "Final Walkthrough",
    description:
      "We walk through every detail together to ensure your complete satisfaction before the project is done.",
  },
];

export default function Process() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-max relative z-10">
        <SectionHeading
          subtitle="Our Process"
          title="Simple, Transparent, Reliable"
          description="We've streamlined our process to make your remodeling experience as smooth and stress-free as possible."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <AnimateOnScroll key={item.step} delay={index * 0.15}>
              <div className="relative text-center group">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-gold-600/30 to-transparent" />
                )}

                {/* Icon circle */}
                <div className="relative inline-flex mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center group-hover:bg-gold-500/15 group-hover:border-gold-500/40 group-hover:shadow-gold transition-all duration-500">
                    <item.icon className="w-9 h-9 text-gold-500" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gold-gradient flex items-center justify-center text-black text-xs font-bold">
                    {item.step}
                  </div>
                </div>

                <h3 className="text-white font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
