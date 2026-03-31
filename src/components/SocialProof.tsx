"use client";

import AnimateOnScroll from "./AnimateOnScroll";

const stats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "98%", label: "On-Time Completion" },
  { value: "4.9★", label: "Average Rating" },
  { value: "10+", label: "Years in Business" },
];

export default function SocialProof() {
  return (
    <section className="relative py-16 px-5 sm:px-8 lg:px-10">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="container-max">
        <AnimateOnScroll>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/[0.06]">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:px-8">
                <p className="text-2xl sm:text-3xl font-display font-bold gold-text mb-1">
                  {stat.value}
                </p>
                <p className="text-neutral-500 text-xs sm:text-sm tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimateOnScroll>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </section>
  );
}
