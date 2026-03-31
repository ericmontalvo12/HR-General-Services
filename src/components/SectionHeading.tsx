"use client";

import AnimateOnScroll from "./AnimateOnScroll";

interface SectionHeadingProps {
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
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <AnimateOnScroll className={`flex flex-col ${alignment} mb-16 lg:mb-20`}>
      <span className="section-label">
        <span className="divider-gold" />
        {label}
      </span>
      <h2 className="section-title">{title}</h2>
      {description && (
        <p className={`section-desc ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </AnimateOnScroll>
  );
}
