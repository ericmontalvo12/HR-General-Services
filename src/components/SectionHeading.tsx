"use client";

import AnimateOnScroll from "./AnimateOnScroll";

interface Props {
  label: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
}: Props) {
  const center = align === "center";

  return (
    <AnimateOnScroll
      className={`flex flex-col ${center ? "items-center text-center" : "items-start text-left"} mb-16 lg:mb-20`}
    >
      <span className="label-gold mb-5">{label}</span>
      <h2 className="font-display text-heading-1 font-semibold text-[var(--text-primary)]">
        {title}
      </h2>
      {description && (
        <p
          className={`text-body text-muted mt-5 max-w-2xl leading-relaxed ${center ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </AnimateOnScroll>
  );
}
