"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import {
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineEye,
} from "react-icons/hi2";

const pillars = [
  {
    icon: HiOutlineSparkles,
    title: "Quality Craftsmanship",
    description:
      "Superior materials and meticulous execution — every joint, seam, and finish built to last.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Reliable Service",
    description:
      "We show up when we say we will, communicate proactively, and deliver what we promise.",
  },
  {
    icon: HiOutlineEye,
    title: "Attention to Detail",
    description:
      "The small things separate good work from great. We obsess over the details so you don't have to.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gold-subtle" />

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left — Story */}
          <AnimateOnScroll direction="left">
            <div>
              <span className="section-label">
                <span className="divider-gold" />
                About Us
              </span>
              <h2 className="section-title mt-1">
                A decade of turning houses into{" "}
                <span className="gold-text">homes.</span>
              </h2>
              <p className="text-neutral-400 text-base leading-relaxed mb-5">
                HR General Services was founded on a simple idea: every
                homeowner deserves a contractor they can actually trust. Over
                10+ years and 200+ projects, we've built that trust one
                kitchen, one bathroom, and one handshake at a time.
              </p>
              <p className="text-neutral-500 text-sm leading-relaxed mb-10">
                We specialize in residential remodeling and construction —
                from complete kitchen overhauls to precision finishing work.
                Our team treats your home like it's our own, because your
                satisfaction is how we build our reputation.
              </p>

              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {[
                  { val: "200+", desc: "Projects" },
                  { val: "10+", desc: "Years" },
                  { val: "100%", desc: "Insured" },
                ].map((s) => (
                  <div key={s.desc}>
                    <p className="text-xl font-display font-bold gold-text">
                      {s.val}
                    </p>
                    <p className="text-neutral-500 text-xs tracking-wide">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right — Pillars */}
          <AnimateOnScroll direction="right">
            <div className="space-y-5">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="card-glass card-glass-hover p-5 flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-gold-500/[0.08] border border-gold-600/15 flex items-center justify-center group-hover:bg-gold-500/15 group-hover:border-gold-500/30 transition-all duration-300">
                    <item.icon className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-[15px] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-neutral-500 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
