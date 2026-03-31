"use client";

import { motion } from "framer-motion";

/* Miniature mock "project dashboard" for the hero visual */
function MockDashboard() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl bg-charcoal-100/80 border border-white/[0.06] overflow-hidden shadow-2xl shadow-black/40">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/[0.06]">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="text-[10px] text-neutral-500 bg-white/[0.04] rounded-md px-3 py-1">
            HR General Services — Project Dashboard
          </div>
        </div>
      </div>

      {/* Dashboard content */}
      <div className="p-5 space-y-4">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Active Projects", value: "12", change: "+3 this month" },
            { label: "Completed", value: "200+", change: "98% on time" },
            { label: "Client Rating", value: "4.9", change: "★★★★★" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/[0.03] rounded-xl p-3 border border-white/[0.04]"
            >
              <p className="text-[9px] text-neutral-500 uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="text-lg font-bold text-white mt-1">{stat.value}</p>
              <p className="text-[9px] text-gold-500 mt-0.5">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Project list */}
        <div className="bg-white/[0.02] rounded-xl border border-white/[0.04] overflow-hidden">
          <div className="px-3.5 py-2.5 border-b border-white/[0.04]">
            <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
              Recent Projects
            </p>
          </div>
          {[
            { name: "Kitchen Remodel — Elm St", status: "In Progress", color: "bg-gold-500" },
            { name: "Master Bath Renovation", status: "Completed", color: "bg-green-500" },
            { name: "Hardwood Floor Install", status: "Starting", color: "bg-blue-400" },
            { name: "Exterior Paint — Oak Ave", status: "Completed", color: "bg-green-500" },
          ].map((proj) => (
            <div
              key={proj.name}
              className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.03] last:border-0"
            >
              <div className="flex items-center gap-2.5">
                <span className={`w-1.5 h-1.5 rounded-full ${proj.color}`} />
                <span className="text-[11px] text-neutral-300">{proj.name}</span>
              </div>
              <span className="text-[10px] text-neutral-500">{proj.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle reflection overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-charcoal" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(212,168,67,0.08),transparent)]" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container-max relative z-10 pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          {/* Left — Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold-600/20 bg-gold-500/[0.06] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse-slow" />
              <span className="text-gold-400 text-xs font-medium tracking-wide">
                Trusted by 200+ homeowners
              </span>
            </div>

            <h1 className="text-display-lg sm:text-display-xl font-display font-bold text-white mb-6">
              Your home,{" "}
              <span className="gold-text">reimagined.</span>
            </h1>

            <p className="text-neutral-400 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg">
              We turn outdated spaces into places you love coming home to.
              Kitchen to rooftop — built with precision, delivered on time.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-14">
              <a href="#contact" className="btn-primary px-8 py-3.5 text-sm">
                Get a Free Estimate
              </a>
              <a href="#services" className="btn-outline px-8 py-3.5 text-sm">
                See What We Do
              </a>
            </div>

            {/* Micro-proof */}
            <div className="flex items-center gap-6 text-sm">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-charcoal bg-gradient-to-br from-gold-600/40 to-gold-800/60 flex items-center justify-center text-[9px] font-bold text-gold-300"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-gold-500 text-xs">
                  ★★★★★ <span className="text-neutral-500">4.9/5</span>
                </div>
                <p className="text-neutral-500 text-xs mt-0.5">
                  From verified homeowners
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — Mock Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="relative hidden lg:block"
          >
            {/* Glow behind dashboard */}
            <div className="absolute -inset-8 bg-radial-gold rounded-3xl blur-2xl opacity-40" />

            <MockDashboard />

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="absolute -left-6 bottom-16 card-glass px-4 py-3 shadow-gold-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-white">Project Completed</p>
                  <p className="text-[10px] text-neutral-500">Kitchen — 2 days early</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-charcoal to-transparent" />
    </section>
  );
}
