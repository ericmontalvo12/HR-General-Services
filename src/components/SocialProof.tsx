"use client";

import AnimateOnScroll from "./AnimateOnScroll";

const stats = [
  { value: "200+", label: "Projects delivered" },
  { value: "98%", label: "On-time completion" },
  { value: "4.9★", label: "Average rating" },
  { value: "10+", label: "Years in business" },
];

export default function SocialProof() {
  return (
    <section className="relative py-14 px-5 sm:px-8 lg:px-10 overflow-hidden">
      <div className="hr-gold absolute top-0 inset-x-0" />

      <AnimateOnScroll className="container-max">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center ${
                i < stats.length - 1
                  ? "lg:border-r lg:border-[var(--border-subtle)]"
                  : ""
              }`}
            >
              <p className="font-display text-heading-2 font-semibold gold-text">
                {s.value}
              </p>
              <p className="text-caption text-faint mt-1 tracking-wide">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </AnimateOnScroll>

      <div className="hr-gold absolute bottom-0 inset-x-0" />
    </section>
  );
}
