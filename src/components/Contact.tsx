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

const info = [
  { icon: HiOutlinePhone, label: "Phone", value: "(555) 123-4567", href: "tel:+15551234567" },
  { icon: HiOutlineEnvelope, label: "Email", value: "info@hrgeneralservices.com", href: "mailto:info@hrgeneralservices.com" },
  { icon: HiOutlineMapPin, label: "Service Area", value: "Greater Metro Area & Surroundings", href: null },
  { icon: HiOutlineClock, label: "Hours", value: "Mon – Sat, 7 AM – 6 PM", href: null },
];

const types = [
  "Kitchen Remodeling",
  "Bathroom Remodeling",
  "Flooring Installation",
  "Painting (Interior / Exterior)",
  "Drywall & Finishing",
  "Roofing",
  "General Renovation",
  "Residential Construction",
  "Other",
];

const input =
  "w-full bg-white/[0.025] border border-subtle rounded-xl px-4 py-3 text-caption text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-gold-400/25 focus:ring-1 focus:ring-gold-400/10 transition-all duration-200";

export default function Contact() {
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="hr-gold absolute top-0 inset-x-0" />

      <div className="container-max relative z-10">
        <SectionHeading
          label="Contact"
          title="Let's talk about your project."
          description="Fill out the form and we'll get back to you within 24 hours with a free, detailed estimate."
        />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Info */}
          <AnimateOnScroll direction="left" className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-heading-3 font-semibold text-[var(--text-primary)] mb-1">
                  HR General Services
                </h3>
                <p className="text-caption text-faint">
                  Construction & Remodeling
                </p>
              </div>

              <div className="space-y-5">
                {info.map((c) => (
                  <div key={c.label} className="flex gap-3 items-start group">
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white/[0.03] border border-subtle flex items-center justify-center group-hover:bg-gold-400/[0.08] group-hover:border-accent transition-all duration-200">
                      <c.icon className="w-4 h-4 text-faint group-hover:text-gold-400 transition-colors" />
                    </div>
                    <div>
                      <p className="text-micro text-faint uppercase tracking-wider mb-0.5">
                        {c.label}
                      </p>
                      {c.href ? (
                        <a href={c.href} className="text-caption text-[var(--text-primary)] hover:text-gold-300 transition-colors">
                          {c.value}
                        </a>
                      ) : (
                        <p className="text-caption text-[var(--text-primary)]">{c.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div>
                <p className="text-micro text-faint uppercase tracking-wider mb-2">
                  Follow Us
                </p>
                <div className="flex gap-2">
                  {["Fb", "Ig", "G"].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="w-8 h-8 rounded-lg bg-white/[0.03] border border-subtle flex items-center justify-center text-micro font-semibold text-faint hover:text-gold-400 hover:border-accent transition-all duration-200"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Form */}
          <AnimateOnScroll direction="right" className="lg:col-span-3">
            <div className="card p-6 sm:p-8">
              {done ? (
                <div className="text-center py-14">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-400/15 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-heading-3 font-semibold text-[var(--text-primary)] mb-2">
                    Request Received
                  </h3>
                  <p className="text-caption text-muted">
                    We&apos;ll be in touch within 24 hours with your estimate.
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-micro text-faint uppercase tracking-wider mb-1.5">
                        Name *
                      </label>
                      <input type="text" required placeholder="John Smith" className={input} />
                    </div>
                    <div>
                      <label className="block text-micro text-faint uppercase tracking-wider mb-1.5">
                        Phone *
                      </label>
                      <input type="tel" required placeholder="(555) 123-4567" className={input} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-micro text-faint uppercase tracking-wider mb-1.5">
                      Email *
                    </label>
                    <input type="email" required placeholder="john@example.com" className={input} />
                  </div>

                  <div>
                    <label className="block text-micro text-faint uppercase tracking-wider mb-1.5">
                      Project Type *
                    </label>
                    <select required defaultValue="" className={input}>
                      <option value="" disabled>Select a project type</option>
                      {types.map((t) => (
                        <option key={t} value={t} className="bg-surface-100">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-micro text-faint uppercase tracking-wider mb-1.5">
                      Tell us about your project
                    </label>
                    <textarea
                      rows={4}
                      placeholder="What are you looking to do? The more detail, the better we can help…"
                      className={`${input} resize-none`}
                    />
                  </div>

                  <button type="submit" className="btn-gold w-full py-3.5 text-body mt-1">
                    Request Free Estimate
                  </button>

                  <p className="text-micro text-faint text-center mt-2">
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
