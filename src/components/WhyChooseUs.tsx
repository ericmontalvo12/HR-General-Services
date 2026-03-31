"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import {
  HiOutlineShieldCheck,
  HiOutlineChatAlt2,
  HiOutlineClock,
  HiOutlineSparkles,
  HiOutlineHome,
  HiOutlineCurrencyDollar,
} from "react-icons/hi";

const benefits = [
  {
    icon: HiOutlineShieldCheck,
    title: "Professional Workmanship",
    description:
      "Our skilled team delivers superior quality on every project, backed by years of experience and industry best practices.",
  },
  {
    icon: HiOutlineChatAlt2,
    title: "Honest Communication",
    description:
      "We keep you informed every step of the way with transparent pricing, timelines, and progress updates.",
  },
  {
    icon: HiOutlineClock,
    title: "On-Time Project Execution",
    description:
      "We respect your time and stick to agreed-upon schedules, completing projects on time without sacrificing quality.",
  },
  {
    icon: HiOutlineSparkles,
    title: "Clean Job Sites",
    description:
      "We treat your home with respect, maintaining a clean and organized workspace throughout the entire project.",
  },
  {
    icon: HiOutlineHome,
    title: "Residential Project Expertise",
    description:
      "Specialized in residential work — we understand homes, homeowners, and what it takes to create beautiful living spaces.",
  },
  {
    icon: HiOutlineCurrencyDollar,
    title: "Free Estimates",
    description:
      "Get a detailed, no-obligation estimate for your project. We believe in fair, upfront pricing with no hidden fees.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Accent glows */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-gold-500/[0.03] rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-gold-500/[0.03] rounded-full blur-[100px] -translate-y-1/2" />

      <div className="container-max relative z-10">
        <SectionHeading
          subtitle="Why Choose Us"
          title="The HR General Services Difference"
          description="We go beyond building — we build trust. Here's why homeowners choose us for their most important investment."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <AnimateOnScroll key={benefit.title} delay={index * 0.1}>
              <div className="flex gap-5 group">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center group-hover:bg-gold-500/20 group-hover:border-gold-500/40 group-hover:shadow-gold transition-all duration-500">
                    <benefit.icon className="w-7 h-7 text-gold-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-gold-500 transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {benefit.description}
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
