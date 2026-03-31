"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import { HiOutlineSparkles, HiOutlineBadgeCheck, HiOutlineEye } from "react-icons/hi";

const highlights = [
  {
    icon: HiOutlineSparkles,
    title: "Quality Craftsmanship",
    description:
      "Every project is built with superior materials and meticulous attention to detail, ensuring results that stand the test of time.",
  },
  {
    icon: HiOutlineBadgeCheck,
    title: "Reliable Service",
    description:
      "We show up on time, communicate clearly, and deliver on our promises — every single project, without exception.",
  },
  {
    icon: HiOutlineEye,
    title: "Attention to Detail",
    description:
      "From the initial design to the final finish, we obsess over the details that transform a good project into a great one.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/[0.02] rounded-full blur-[120px]" />

      <div className="container-max relative z-10">
        <SectionHeading
          subtitle="About Us"
          title="Building Trust, One Home at a Time"
          description="HR General Services is a premier residential construction and remodeling company dedicated to transforming homes with expert craftsmanship and unwavering commitment to quality."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center mt-8">
          {/* Left: About visual */}
          <AnimateOnScroll direction="left">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl border border-gold-600/15 bg-charcoal-50 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-charcoal-200 via-charcoal to-charcoal-200" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <svg viewBox="0 0 100 80" className="w-24 h-24 mx-auto mb-4" fill="none">
                      <path d="M50 5L5 40V75H40V55H60V75H95V40L50 5Z" stroke="url(#aboutGold)" strokeWidth="1.5" />
                      <path d="M25 75V40L50 20L75 40V75" stroke="url(#aboutGold)" strokeWidth="1" opacity="0.5" />
                      <defs>
                        <linearGradient id="aboutGold" x1="5" y1="5" x2="95" y2="75">
                          <stop stopColor="#B8860B" />
                          <stop offset="0.5" stopColor="#FFD700" />
                          <stop offset="1" stopColor="#B8860B" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <p className="text-gold-600/50 font-display text-lg">Years of Excellence</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4 w-10 h-10 border-l-2 border-t-2 border-gold-600/20 rounded-tl-lg" />
                <div className="absolute bottom-4 right-4 w-10 h-10 border-r-2 border-b-2 border-gold-600/20 rounded-br-lg" />
              </div>

              {/* Experience badge */}
              <div className="absolute -bottom-6 -right-6 bg-charcoal-100 border border-gold-600/20 rounded-2xl p-5 shadow-gold">
                <div className="text-gold-500 font-display text-3xl font-bold">10+</div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right: Text + highlights */}
          <AnimateOnScroll direction="right">
            <div>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                With over a decade of experience in residential construction and
                remodeling, HR General Services has earned a reputation for
                delivering exceptional results. We specialize in transforming
                living spaces — from complete kitchen overhauls to detailed
                finishing work.
              </p>
              <p className="text-gray-400 leading-relaxed mb-10">
                Our team of skilled professionals takes pride in every project,
                treating your home as if it were our own. We believe every
                homeowner deserves a contractor they can trust, and we work hard
                to be that partner for every client we serve.
              </p>

              <div className="space-y-6">
                {highlights.map((item, i) => (
                  <div key={item.title} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors duration-300">
                      <item.icon className="w-6 h-6 text-gold-500" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
