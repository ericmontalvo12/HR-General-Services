"use client";

import { motion } from "framer-motion";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import {
  HiOutlineHome,
  HiOutlineColorSwatch,
  HiOutlineCube,
  HiOutlineSparkles,
} from "react-icons/hi";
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
      "Transform your kitchen into a stunning, functional space with custom cabinetry, countertops, and modern layouts tailored to your lifestyle.",
  },
  {
    icon: MdOutlineBathtub,
    title: "Bathroom Remodeling",
    description:
      "Create your dream bathroom with elegant tile work, vanities, fixtures, and spa-inspired designs that add beauty and value to your home.",
  },
  {
    icon: HiOutlineCube,
    title: "Flooring Installation",
    description:
      "Premium flooring solutions including hardwood, tile, laminate, and luxury vinyl — installed with precision for a flawless finish.",
  },
  {
    icon: HiOutlineColorSwatch,
    title: "Interior & Exterior Painting",
    description:
      "Professional painting services that refresh and revitalize your home with clean lines, premium paints, and lasting results.",
  },
  {
    icon: HiOutlineSparkles,
    title: "Drywall & Finishing",
    description:
      "Expert drywall installation, repair, and finishing services for seamless walls and ceilings that look flawless throughout your home.",
  },
  {
    icon: MdOutlineRoofing,
    title: "Roofing Repairs & Installation",
    description:
      "Protect your home with reliable roofing services — from minor repairs to complete roof replacements, built to withstand the elements.",
  },
  {
    icon: HiOutlineHome,
    title: "General Home Renovations",
    description:
      "Complete home renovation services to modernize, expand, and enhance every room in your house with expert care and attention.",
  },
  {
    icon: MdOutlineConstruction,
    title: "Residential Construction",
    description:
      "Full-scale residential construction services from foundation to finish, building quality homes and additions you'll love for years.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-100/30 to-charcoal" />

      <div className="container-max relative z-10">
        <SectionHeading
          subtitle="Our Services"
          title="Comprehensive Home Improvement"
          description="From minor upgrades to major renovations, we offer a full range of residential construction and remodeling services to bring your vision to life."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <AnimateOnScroll
              key={service.title}
              delay={index * 0.08}
              className="h-full"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="card-dark p-6 h-full flex flex-col group cursor-default"
              >
                <div className="w-14 h-14 rounded-xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center mb-5 group-hover:bg-gold-500/20 group-hover:border-gold-600/40 transition-all duration-500">
                  <service.icon className="w-7 h-7 text-gold-500" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-gold-500 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed flex-1">
                  {service.description}
                </p>
                <div className="mt-5 pt-4 border-t border-gold-600/10">
                  <span className="text-gold-500 text-sm font-medium group-hover:tracking-wider transition-all duration-300">
                    Learn More →
                  </span>
                </div>
              </motion.div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
