"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import {
  HiOutlineSparkles,
  HiOutlineShieldCheck,
  HiOutlineEye,
} from "react-icons/hi2";

const pillars = [
  {
    icon: HiOutlineSparkles,
    title: "Quality Craftsmanship",
    body: "Superior materials and meticulous execution — every joint, seam, and finish crafted to elevate the spaces you live in.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Reliable Service",
    body: "We show up when we say we will, communicate proactively, and deliver what we promise.",
  },
  {
    icon: HiOutlineEye,
    title: "Attention to Detail",
    body: "The small things separate good from great. We obsess over details so you don't have to.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Atmospheric */}
      <div className="glow-orb w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2 opacity-50" />

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-[1.1fr,1fr] gap-16 lg:gap-24 items-start">
          {/* Left — editorial copy */}
          <AnimateOnScroll direction="left">
            <span className="label-gold mb-6 block">About Us</span>
            <h2 className="font-display text-heading-1 font-semibold text-[var(--text-primary)] mb-6">
              A decade of turning houses{" "}
              <span className="gold-text italic">into homes.</span>
            </h2>
            <p className="text-body text-muted leading-relaxed mb-4">
              HR General Services was founded on a simple idea: every
              homeowner deserves a contractor they can actually trust. Over
              10+ years and 200+ projects, we&apos;ve built that trust one
              kitchen, one bathroom, and one handshake at a time.
            </p>
            <p className="text-body text-faint leading-relaxed mb-10">
              We specialize in interior remodeling —
              from complete kitchen overhauls to precision finishing work.
              Our team treats your home like it&apos;s our own, because your
              satisfaction is how we build our reputation.
            </p>

            {/* Inline stats */}
            <div className="flex gap-10">
              {[
                { val: "200+", desc: "Projects" },
                { val: "10+", desc: "Years" },
                { val: "100%", desc: "Insured" },
              ].map((s) => (
                <div key={s.desc}>
                  <p className="font-display text-heading-3 font-semibold gold-text">
                    {s.val}
                  </p>
                  <p className="text-micro text-faint uppercase tracking-wider mt-0.5">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          {/* Right — pillar cards */}
          <AnimateOnScroll direction="right">
            <div className="space-y-4">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="card card-hover flex gap-4 p-5 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gold-400/[0.06] border border-accent flex items-center justify-center group-hover:bg-gold-400/[0.12] transition-colors duration-300">
                    <p.icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="text-body font-semibold text-[var(--text-primary)] mb-1">
                      {p.title}
                    </h4>
                    <p className="text-caption text-muted leading-relaxed">
                      {p.body}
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
