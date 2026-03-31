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
    description: "Custom white oak cabinetry, waterfall quartz island, and recessed lighting throughout.",
    gradient: "from-amber-900/30 via-charcoal-50 to-charcoal-100",
  },
  {
    title: "Luxury Bathroom Retreat",
    category: "Bathroom",
    description: "Floor-to-ceiling porcelain tile, frameless glass walk-in, and heated flooring.",
    gradient: "from-sky-900/20 via-charcoal-50 to-charcoal-100",
  },
  {
    title: "Whole-Home Hardwood",
    category: "Flooring",
    description: "2,400 sq ft of white oak hardwood with seamless transitions across three levels.",
    gradient: "from-orange-900/20 via-charcoal-50 to-charcoal-100",
  },
  {
    title: "Complete Interior Repaint",
    category: "Painting",
    description: "Designer color consultation, full prep, and premium low-VOC paint throughout.",
    gradient: "from-stone-700/30 via-charcoal-50 to-charcoal-100",
  },
  {
    title: "Curb Appeal Overhaul",
    category: "Exterior",
    description: "New siding, exterior paint, updated trim, and landscaping accents.",
    gradient: "from-emerald-900/20 via-charcoal-50 to-charcoal-100",
  },
  {
    title: "Chef's Kitchen Upgrade",
    category: "Kitchen",
    description: "Professional appliance suite, butcher block prep station, and custom pantry storage.",
    gradient: "from-yellow-900/20 via-charcoal-50 to-charcoal-100",
  },
];

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered = active === "All"
    ? projects
    : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-50/30 to-charcoal" />

      <div className="container-max relative z-10">
        <SectionHeading
          label="Projects"
          title="See the work. Judge the results."
          description="Every project in our portfolio is a real home, a real family, and a real transformation. Here's a sample of what we do."
        />

        {/* Filter pills */}
        <AnimateOnScroll className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                active === cat
                  ? "bg-gold-gradient text-charcoal shadow-gold-sm"
                  : "bg-white/[0.04] text-neutral-500 border border-white/[0.06] hover:border-white/[0.12] hover:text-neutral-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimateOnScroll>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
              >
                <div className="card-glass card-glass-hover overflow-hidden">
                  {/* Image area */}
                  <div
                    className={`aspect-[3/2] bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center opacity-40 group-hover:opacity-60 transition-opacity">
                        <svg viewBox="0 0 48 48" className="w-10 h-10 mx-auto mb-1" fill="none">
                          <rect x="4" y="14" width="40" height="30" rx="2" stroke="#D4A843" strokeWidth="1.2" />
                          <circle cx="16" cy="26" r="4" stroke="#D4A843" strokeWidth="1.2" />
                          <path d="M4 36L16 28L28 34L44 22V44H4V36Z" fill="rgba(212,168,67,0.1)" stroke="#D4A843" strokeWidth="0.8" />
                        </svg>
                        <p className="text-gold-600/60 text-[10px]">Project Photo</p>
                      </div>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-charcoal/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                      <span className="text-gold-400 text-xs font-medium border border-gold-500/40 rounded-full px-4 py-1.5 backdrop-blur-sm">
                        View Details
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <span className="text-gold-500/70 text-[10px] font-semibold tracking-[0.15em] uppercase">
                      {project.category}
                    </span>
                    <h3 className="text-white font-semibold text-sm mt-1 mb-1.5 group-hover:text-gold-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-neutral-500 text-xs leading-relaxed">
                      {project.description}
                    </p>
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
