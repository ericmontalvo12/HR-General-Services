"use client";

import AnimateOnScroll from "./AnimateOnScroll";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <AnimateOnScroll className="text-center mb-16">
      <span className="text-gold-500 font-semibold text-sm tracking-[0.2em] uppercase">
        {subtitle}
      </span>
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-white">
        {title}
      </h2>
      <div className="section-divider mb-6" />
      {description && (
        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          {description}
        </p>
      )}
    </AnimateOnScroll>
  );
}
