"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];

/* Staggered entry orchestration */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = (y = 30) => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
});

/* Mini mock dashboard — the "product preview" */
function Dashboard() {
  const rows = [
    { name: "Kitchen Remodel — Elm St", tag: "In Progress", dot: "bg-gold-400" },
    { name: "Master Bath Renovation", tag: "Completed", dot: "bg-emerald-400" },
    { name: "Hardwood Floor Install", tag: "Starting Mon", dot: "bg-sky-400" },
    { name: "Basement Finishing — Oak Ave", tag: "Completed", dot: "bg-emerald-400" },
  ];

  return (
    <div className="card-elevated rounded-2xl overflow-hidden">
      {/* Chrome bar */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-subtle">
        <span className="flex gap-1.5">
          <i className="w-2 h-2 rounded-full bg-[#FF5F57]" />
          <i className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
          <i className="w-2 h-2 rounded-full bg-[#28C840]" />
        </span>
        <span className="flex-1 text-center text-micro text-faint bg-white/[0.03] rounded-md mx-8 py-0.5">
          HR General Services — Dashboard
        </span>
      </div>

      <div className="p-5 space-y-4">
        {/* KPIs */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { n: "12", l: "Active", sub: "+3 this month" },
            { n: "200+", l: "Completed", sub: "98% on time" },
            { n: "4.9", l: "Rating", sub: "★★★★★" },
          ].map((k) => (
            <div key={k.l} className="rounded-xl bg-white/[0.025] border border-subtle p-3">
              <p className="text-micro text-faint uppercase">{k.l}</p>
              <p className="text-lg font-bold text-[var(--text-primary)] mt-0.5 font-display">
                {k.n}
              </p>
              <p className="text-micro text-gold-500 mt-0.5">{k.sub}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-xl border border-subtle overflow-hidden">
          <div className="px-4 py-2 border-b border-subtle">
            <p className="text-micro font-semibold text-faint uppercase tracking-wider">
              Recent Projects
            </p>
          </div>
          {rows.map((r) => (
            <div
              key={r.name}
              className="flex items-center justify-between px-4 py-2.5 border-b border-subtle last:border-0"
            >
              <span className="flex items-center gap-2">
                <i className={`w-1.5 h-1.5 rounded-full ${r.dot}`} />
                <span className="text-caption text-[var(--text-primary)]/80">
                  {r.name}
                </span>
              </span>
              <span className="text-micro text-faint">{r.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden"
    >
      {/* --- Atmosphere --- */}
      <div className="absolute inset-0 bg-surface" />
      {/* Radial gold bleed from top */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_-10%,rgba(196,155,42,0.10),transparent)]" />
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-pattern opacity-60" />
      {/* Top edge accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      <div className="container-max relative z-10 pt-28 pb-20 lg:pt-36 lg:pb-28">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid lg:grid-cols-[1fr,0.95fr] gap-16 lg:gap-12 items-center"
        >
          {/* ---- Copy ---- */}
          <div>
            <motion.div variants={item(16)}>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-accent bg-gold-400/[0.04] mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse-gold" />
                <span className="text-micro font-medium text-gold-400 tracking-wide">
                  Trusted by 200+ homeowners
                </span>
              </div>
            </motion.div>

            <motion.h1
              variants={item(30)}
              className="font-display text-hero font-semibold text-[var(--text-primary)]"
            >
              Your home,
              <br />
              <span className="gold-text italic">reimagined.</span>
            </motion.h1>

            <motion.p
              variants={item()}
              className="text-body-lg text-muted mt-6 max-w-[480px]"
            >
              We transform the rooms you live in every day — kitchens,
              bathrooms, living spaces, and more. Interior remodeling done
              right, delivered on schedule.
            </motion.p>

            <motion.div
              variants={item()}
              className="flex flex-col sm:flex-row gap-3 mt-10"
            >
              <a href="#contact" className="btn-gold px-8 py-3.5 text-body">
                Get a Free Estimate
              </a>
              <a href="#services" className="btn-ghost px-8 py-3.5 text-body">
                See Our Work
              </a>
            </motion.div>

            {/* Social proof micro-strip */}
            <motion.div
              variants={item()}
              className="flex items-center gap-5 mt-14"
            >
              <div className="flex -space-x-2.5">
                {["J", "M", "S", "L"].map((c, i) => (
                  <div
                    key={c}
                    className="w-8 h-8 rounded-full border-2 border-surface bg-gold-matte flex items-center justify-center text-[10px] font-bold text-surface"
                    style={{ zIndex: 4 - i }}
                  >
                    {c}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-caption text-gold-400 font-medium">
                  ★★★★★{" "}
                  <span className="text-faint font-normal">4.9 / 5</span>
                </span>
                <span className="text-micro text-faint">
                  from verified homeowners
                </span>
              </div>
            </motion.div>
          </div>

          {/* ---- Dashboard Visual ---- */}
          <motion.div
            variants={item(40)}
            className="relative hidden lg:block"
          >
            {/* Ambient glow */}
            <div className="glow-orb w-[420px] h-[420px] -top-16 -right-16" />

            <Dashboard />

            {/* Floating notification */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6, ease }}
              className="absolute -left-8 bottom-20 card px-4 py-3 shadow-glow-sm flex items-center gap-3"
            >
              <span className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>
                <p className="text-caption font-semibold text-[var(--text-primary)]">
                  Project Complete
                </p>
                <p className="text-micro text-faint">Kitchen — 2 days early</p>
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-surface to-transparent" />
    </section>
  );
}
