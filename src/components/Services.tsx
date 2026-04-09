"use client";

import { motion } from "framer-motion";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import {
  HiOutlineHome,
  HiOutlinePaintBrush,
  HiOutlineWrenchScrewdriver,
  HiOutlineSquares2X2,
} from "react-icons/hi2";
import {
  MdOutlineKitchen,
  MdOutlineBathtub,
} from "react-icons/md";
import {
  HiOutlineCube,
  HiOutlineRectangleGroup,
} from "react-icons/hi2";

const services = [
  {
    icon: MdOutlineKitchen,
    title: "Kitchen Remodeling",
    body: "Custom cabinetry, quartz countertops, and modern layouts — designed for the way you actually live.",
    accent: "from-amber-400/10 to-transparent",
  },
  {
    icon: MdOutlineBathtub,
    title: "Bathroom Remodeling",
    body: "Walk-in showers, premium tile, and spa-level design that add comfort and real value.",
    accent: "from-sky-400/10 to-transparent",
  },
  {
    icon: HiOutlineSquares2X2,
    title: "Flooring Installation",
    body: "Hardwood, tile, luxury vinyl — installed flush and flawless, room to room.",
    accent: "from-orange-400/10 to-transparent",
  },
  {
    icon: HiOutlinePaintBrush,
    title: "Painting",
    body: "Clean lines, premium paints, and thorough prep that makes the finish last years.",
    accent: "from-rose-400/10 to-transparent",
  },
  {
    icon: HiOutlineWrenchScrewdriver,
    title: "Drywall & Finishing",
    body: "Seamless walls, invisible repairs. The kind of craft you feel but never see.",
    accent: "from-violet-400/10 to-transparent",
  },
  {
    icon: HiOutlineRectangleGroup,
    title: "Interior Trim & Millwork",
    body: "Crown molding, baseboards, built-ins, and custom carpentry that give every room a polished, finished feel.",
    accent: "from-emerald-400/10 to-transparent",
  },
  {
    icon: HiOutlineHome,
    title: "Full Room Renovation",
    body: "Complete interior transformations that modernize and revitalize every corner of your home.",
    accent: "from-teal-400/10 to-transparent",
  },
  {
    icon: HiOutlineCube,
    title: "Basement Finishing",
    body: "Transform unfinished space into livable square footage — home offices, gyms, media rooms, and more.",
    accent: "from-gold-400/10 to-transparent",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface-50/30 to-surface" />

      <div className="container-max relative z-10">
        <SectionHeading
          label="Services"
          title="Everything your home needs. One team."
          description="From minor upgrades to full renovations — one crew, one timeline, zero headaches."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {services.map((s, i) => (
            <AnimateOnScroll key={s.title} delay={i * 0.05} className="h-full">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="card card-hover p-5 h-full flex flex-col group cursor-default relative overflow-hidden"
              >
                {/* Colored glow on hover */}
                <div
                  className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-radial ${s.accent} opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500`}
                />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-10 h-10 rounded-xl bg-gold-400/[0.06] border border-accent flex items-center justify-center mb-4 group-hover:bg-gold-400/[0.12] group-hover:border-gold-400/20 transition-all duration-300">
                    <s.icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <h3 className="text-body font-semibold text-[var(--text-primary)] mb-2 group-hover:text-gold-300 transition-colors duration-300">
                    {s.title}
                  </h3>
                  <p className="text-caption text-muted leading-relaxed flex-1">
                    {s.body}
                  </p>
                </div>
              </motion.div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
