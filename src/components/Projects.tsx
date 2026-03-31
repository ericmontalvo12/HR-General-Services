"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";

const categories = ["All", "Kitchen", "Bathroom", "Flooring", "Painting", "Exterior"];

const projects = [
  {
    title: "Modern Kitchen Transformation",
    category: "Kitchen",
    desc: "Custom white oak cabinetry, waterfall quartz island, and architectural lighting.",
    tone: "from-amber-700/20",
  },
  {
    title: "Luxury Bathroom Retreat",
    category: "Bathroom",
    desc: "Floor-to-ceiling porcelain, frameless glass walk-in, and radiant heated floors.",
    tone: "from-sky-700/20",
  },
  {
    title: "Whole-Home Hardwood",
    category: "Flooring",
    desc: "2,400 sq ft of white oak with seamless transitions across three living levels.",
    tone: "from-orange-700/20",
  },
  {
    title: "Complete Interior Repaint",
    category: "Painting",
    desc: "Designer palette, full prep, and premium low-VOC paint throughout every room.",
    tone: "from-rose-700/15",
  },
  {
    title: "Curb Appeal Overhaul",
    category: "Exterior",
    desc: "New siding, exterior paint, updated trim, and curated landscaping accents.",
    tone: "from-emerald-700/15",
  },
  {
    title: "Chef's Kitchen Upgrade",
    category: "Kitchen",
    desc: "Professional appliance suite, butcher block prep station, custom pantry.",
    tone: "from-yellow-700/15",
  },
];

export default function Projects() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface-50/20 to-surface" />

      <div className="container-max relative z-10">
        <SectionHeading
          label="Projects"
          title="See the work. Judge the results."
          description="Every project here is a real home, a real family, and a real transformation."
        />

        {/* Pill filters */}
        <AnimateOnScroll className="flex flex-wrap justify-center gap-2 mb-14">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-1.5 rounded-full text-caption font-medium transition-all duration-300 ${
                active === c
                  ? "bg-gold-shine bg-[length:200%_auto] text-surface shadow-glow-sm"
                  : "bg-white/[0.03] text-faint border border-subtle hover:border-white/[0.08] hover:text-muted"
              }`}
            >
              {c}
            </button>
          ))}
        </AnimateOnScroll>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer"
              >
                <div className="card card-hover overflow-hidden">
                  {/* Placeholder image */}
                  <div className={`aspect-[3/2] bg-gradient-to-br ${p.tone} to-surface-100 relative`}>
                    <div className="absolute inset-0 flex items-center justify-center opacity-25 group-hover:opacity-40 transition-opacity duration-500">
                      <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
                        <rect x="4" y="14" width="40" height="28" rx="2" stroke="currentColor" strokeWidth="1" className="text-gold-600" />
                        <circle cx="16" cy="26" r="4" stroke="currentColor" strokeWidth="1" className="text-gold-600" />
                        <path d="M4 36L16 28L28 34L44 22V42H4V36Z" fill="currentColor" className="text-gold-600/20" />
                      </svg>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-surface/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center backdrop-blur-[2px]">
                      <span className="text-micro font-semibold text-gold-300 border border-gold-400/30 rounded-full px-4 py-1.5 tracking-wide uppercase">
                        View Project
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <span className="text-micro font-semibold text-gold-500/60 uppercase tracking-[0.15em]">
                      {p.category}
                    </span>
                    <h3 className="text-body font-semibold text-[var(--text-primary)] mt-1 mb-1 group-hover:text-gold-300 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-caption text-muted">{p.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
