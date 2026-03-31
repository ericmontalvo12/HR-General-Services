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
  MdOutlineRoofing,
  MdOutlineConstruction,
} from "react-icons/md";

const services = [
  {
    icon: MdOutlineKitchen,
    title: "Kitchen Remodeling",
    description:
      "Custom cabinetry, quartz countertops, and modern layouts — designed around the way you actually cook and live.",
  },
  {
    icon: MdOutlineBathtub,
    title: "Bathroom Remodeling",
    description:
      "Walk-in showers, premium tile, and spa-inspired designs that add comfort and serious value to your home.",
  },
  {
    icon: HiOutlineSquares2X2,
    title: "Flooring Installation",
    description:
      "Hardwood, tile, luxury vinyl — installed flush and flawless with seamless room-to-room transitions.",
  },
  {
    icon: HiOutlinePaintBrush,
    title: "Interior & Exterior Painting",
    description:
      "Clean lines, premium paints, and prep work that makes the finish last years, not months.",
  },
  {
    icon: HiOutlineWrenchScrewdriver,
    title: "Drywall & Finishing",
    description:
      "Seamless walls, perfect ceilings, and invisible repairs. The kind of work you feel but don't see.",
  },
  {
    icon: MdOutlineRoofing,
    title: "Roofing",
    description:
      "From minor leak repairs to full replacements — built to protect your home through every season.",
  },
  {
    icon: HiOutlineHome,
    title: "Home Renovations",
    description:
      "Complete room transformations that modernize, open up, and revitalize every corner of your house.",
  },
  {
    icon: MdOutlineConstruction,
    title: "Residential Construction",
    description:
      "Full-scale builds and additions from foundation to finish — quality homes you'll love for decades.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-50/40 to-charcoal" />

      <div className="container-max relative z-10">
        <SectionHeading
          label="Services"
          title="Everything your home needs. One team."
          description="From minor upgrades to major renovations — we handle the full scope so you deal with one crew, one timeline, and zero headaches."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <AnimateOnScroll
              key={service.title}
              delay={index * 0.06}
              className="h-full"
            >
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="card-glass card-glass-hover p-5 h-full flex flex-col group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-gold-500/[0.07] border border-gold-600/10 flex items-center justify-center mb-4 group-hover:bg-gold-500/15 group-hover:border-gold-500/25 transition-all duration-300">
                  <service.icon className="w-5 h-5 text-gold-500" />
                </div>
                <h3 className="text-white font-semibold text-[15px] mb-2 group-hover:text-gold-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-neutral-500 text-[13px] leading-relaxed flex-1">
                  {service.description}
                </p>
              </motion.div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
