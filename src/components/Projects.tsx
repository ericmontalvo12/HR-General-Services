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
    description: "Complete kitchen remodel with custom cabinetry and quartz countertops",
    gradient: "from-amber-900/40 via-charcoal to-charcoal-100",
  },
  {
    title: "Luxury Bathroom Retreat",
    category: "Bathroom",
    description: "Spa-inspired bathroom with walk-in shower and premium tile work",
    gradient: "from-yellow-900/30 via-charcoal to-charcoal-100",
  },
  {
    title: "Hardwood Flooring Install",
    category: "Flooring",
    description: "Whole-home hardwood flooring installation with seamless transitions",
    gradient: "from-orange-900/30 via-charcoal to-charcoal-100",
  },
  {
    title: "Whole-Home Interior Paint",
    category: "Painting",
    description: "Complete interior repaint with designer color consultation",
    gradient: "from-stone-800/50 via-charcoal to-charcoal-100",
  },
  {
    title: "Exterior Renovation",
    category: "Exterior",
    description: "Full exterior update including siding, paint, and landscaping accents",
    gradient: "from-emerald-900/20 via-charcoal to-charcoal-100",
  },
  {
    title: "Chef's Kitchen Upgrade",
    category: "Kitchen",
    description: "Gourmet kitchen with professional appliances and island seating",
    gradient: "from-amber-800/30 via-charcoal to-charcoal-100",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-100/20 to-charcoal" />

      <div className="container-max relative z-10">
        <SectionHeading
          subtitle="Featured Projects"
          title="Our Recent Work"
          description="Explore our portfolio of residential construction and remodeling projects. Each project reflects our commitment to quality and craftsmanship."
        />

        {/* Filter tabs */}
        <AnimateOnScroll className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gold-gradient text-black shadow-gold"
                  : "bg-charcoal-50 text-gray-400 border border-gold-600/10 hover:border-gold-600/30 hover:text-gold-500"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimateOnScroll>

        {/* Project grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
              >
                <div className="card-dark overflow-hidden">
                  {/* Image placeholder */}
                  <div className={`aspect-[4/3] bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <svg viewBox="0 0 60 60" className="w-16 h-16 mx-auto mb-2 opacity-30" fill="none">
                          <rect x="5" y="20" width="50" height="35" rx="2" stroke="#D4A843" strokeWidth="1.5" />
                          <circle cx="20" cy="32" r="5" stroke="#D4A843" strokeWidth="1.5" />
                          <path d="M5 45L20 35L35 42L55 28V55H5V45Z" fill="rgba(212,168,67,0.15)" stroke="#D4A843" strokeWidth="1" />
                        </svg>
                        <p className="text-gold-600/40 text-xs">Project Photo</p>
                      </div>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <span className="text-gold-500 font-semibold text-sm border border-gold-500/50 rounded-full px-5 py-2">
                        View Project
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <span className="text-gold-500 text-xs font-semibold tracking-wider uppercase">
                      {project.category}
                    </span>
                    <h3 className="text-white font-semibold mt-1 mb-2 group-hover:text-gold-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm">{project.description}</p>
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
