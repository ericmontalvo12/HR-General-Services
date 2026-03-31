"use client";

import { useState, FormEvent } from "react";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import {
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlineClock,
} from "react-icons/hi2";

const contactInfo = [
  {
    icon: HiOutlinePhone,
    label: "Phone",
    value: "(555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: HiOutlineEnvelope,
    label: "Email",
    value: "info@hrgeneralservices.com",
    href: "mailto:info@hrgeneralservices.com",
  },
  {
    icon: HiOutlineMapPin,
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

const inputClasses =
  "w-full bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-gold-500/30 focus:ring-1 focus:ring-gold-500/10 transition-all duration-200";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="container-max relative z-10">
        <SectionHeading
          label="Contact"
          title="Let's talk about your project."
          description="Fill out the form below and we'll get back to you within 24 hours with a free, detailed estimate."
        />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left — Contact info */}
          <AnimateOnScroll direction="left" className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-xl font-bold text-white mb-1">
                  HR General Services
                </h3>
                <p className="text-neutral-500 text-sm">
                  Construction & Remodeling
                </p>
              </div>

              <div className="space-y-5">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-3 group">
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center group-hover:bg-gold-500/10 group-hover:border-gold-500/20 transition-all duration-200">
                      <item.icon className="w-4 h-4 text-neutral-500 group-hover:text-gold-500 transition-colors" />
                    </div>
                    <div>
                      <p className="text-neutral-600 text-[10px] uppercase tracking-[0.12em] mb-0.5">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white text-sm hover:text-gold-400 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div>
                <p className="text-neutral-600 text-[10px] uppercase tracking-[0.12em] mb-2.5">
                  Follow Us
                </p>
                <div className="flex gap-2">
                  {["Fb", "Ig", "G"].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-neutral-600 text-[10px] font-semibold hover:text-gold-500 hover:border-gold-500/20 transition-all duration-200"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right — Form */}
          <AnimateOnScroll direction="right" className="lg:col-span-3">
            <div className="card-glass p-6 sm:p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-7 h-7 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    Request Received
                  </h3>
                  <p className="text-neutral-400 text-sm">
                    We&apos;ll be in touch within 24 hours with your estimate.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-neutral-500 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Smith"
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-neutral-500 mb-1.5">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(555) 123-4567"
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-neutral-500 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-neutral-500 mb-1.5">
                      Project Type *
                    </label>
                    <select required defaultValue="" className={inputClasses}>
                      <option value="" disabled className="text-neutral-600">
                        Select a project type
                      </option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t} className="bg-charcoal-100">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-neutral-500 mb-1.5">
                      Tell us about your project
                    </label>
                    <textarea
                      rows={4}
                      placeholder="What are you looking to do? The more detail, the better we can help..."
                      className={`${inputClasses} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full py-3.5 text-sm mt-2"
                  >
                    Request Free Estimate
                  </button>

                  <p className="text-neutral-600 text-[11px] text-center">
                    We respect your privacy. No spam, ever.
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
