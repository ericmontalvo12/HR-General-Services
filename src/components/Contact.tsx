"use client";

import { useState, FormEvent } from "react";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import {
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiOutlineClock,
} from "react-icons/hi";

const contactInfo = [
  {
    icon: HiOutlinePhone,
    label: "Phone",
    value: "(555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: HiOutlineMail,
    label: "Email",
    value: "info@hrgeneralservices.com",
    href: "mailto:info@hrgeneralservices.com",
  },
  {
    icon: HiOutlineLocationMarker,
    label: "Service Area",
    value: "Greater Metro Area & Surrounding Communities",
    href: null,
  },
  {
    icon: HiOutlineClock,
    label: "Hours",
    value: "Mon – Sat: 7:00 AM – 6:00 PM",
    href: null,
  },
];

const projectTypes = [
  "Kitchen Remodeling",
  "Bathroom Remodeling",
  "Flooring Installation",
  "Interior / Exterior Painting",
  "Drywall & Finishing",
  "Roofing",
  "General Renovation",
  "Residential Construction",
  "Other",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container-max relative z-10">
        <SectionHeading
          subtitle="Get In Touch"
          title="Request a Free Estimate"
          description="Ready to transform your home? Fill out the form below and we'll get back to you within 24 hours with a free, no-obligation estimate."
        />

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <AnimateOnScroll direction="left" className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  HR General Services
                </h3>
                <p className="text-gray-400">
                  Construction & Remodeling
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4 group">
                    <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-gold-500/10 border border-gold-600/20 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors duration-300">
                      <item.icon className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white hover:text-gold-500 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-3">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {["Facebook", "Instagram", "Google"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-10 h-10 rounded-xl bg-charcoal-50 border border-gold-600/10 flex items-center justify-center text-gray-400 hover:text-gold-500 hover:border-gold-500/30 transition-all duration-300 text-xs font-semibold"
                    >
                      {social[0]}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Contact form */}
          <AnimateOnScroll direction="right" className="lg:col-span-3">
            <div className="card-dark p-6 md:p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gold-500/20 border border-gold-500/30 flex items-center justify-center mx-auto mb-6">
                    <svg
                      className="w-8 h-8 text-gold-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    Thank You!
                  </h3>
                  <p className="text-gray-400">
                    We&apos;ve received your request and will get back to you within 24
                    hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Smith"
                        className="w-full bg-charcoal-200 border border-gold-600/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/40 focus:ring-1 focus:ring-gold-500/20 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 123-4567"
                        className="w-full bg-charcoal-200 border border-gold-600/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/40 focus:ring-1 focus:ring-gold-500/20 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full bg-charcoal-200 border border-gold-600/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/40 focus:ring-1 focus:ring-gold-500/20 transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Project Type *
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="w-full bg-charcoal-200 border border-gold-600/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500/40 focus:ring-1 focus:ring-gold-500/20 transition-all duration-300 appearance-none"
                    >
                      <option value="" disabled className="text-gray-600">
                        Select a project type
                      </option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type} className="bg-charcoal-200">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Project Details
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your project — the more details, the better we can help..."
                      className="w-full bg-charcoal-200 border border-gold-600/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-gold-500/40 focus:ring-1 focus:ring-gold-500/20 transition-all duration-300 resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-4 text-lg">
                    Request Free Estimate
                  </button>

                  <p className="text-gray-500 text-xs text-center">
                    By submitting this form, you agree to be contacted regarding your
                    project. We respect your privacy and will never share your
                    information.
                  </p>
                </form>
              )}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
