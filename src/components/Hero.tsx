"use client";

import { motion } from "framer-motion";
import {
  HiOutlineShieldCheck,
  HiOutlineStar,
  HiOutlineClock,
} from "react-icons/hi";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-charcoal" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,168,67,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,168,67,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gold accent glow */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -left-32 w-72 h-72 bg-gold-600/5 rounded-full blur-[100px]" />

      {/* Decorative gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="container-max relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-600/20 bg-gold-500/5 mb-8">
              <div className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
              <span className="text-gold-500 text-sm font-medium">
                Trusted by Homeowners Since Day One
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-6">
              Residential{" "}
              <span className="gold-text">Construction</span>
              <br />& Remodeling{" "}
              <span className="gold-text">Done Right</span>
            </h1>

            <p className="text-gray-400 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
              Quality craftsmanship and reliable service to transform your home.
              From kitchens to rooftops, we bring your vision to life with
              precision and care.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#contact" className="btn-primary text-lg px-10 py-4">
                Get a Free Quote
              </a>
              <a href="#services" className="btn-secondary text-lg px-10 py-4">
                View Services
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-8">
              {[
                {
                  icon: HiOutlineShieldCheck,
                  label: "Licensed & Insured",
                },
                { icon: HiOutlineStar, label: "5-Star Reviews" },
                { icon: HiOutlineClock, label: "On-Time Delivery" },
              ].map((badge) => (
                <div key={badge.label} className="flex items-center gap-2">
                  <badge.icon className="w-5 h-5 text-gold-500" />
                  <span className="text-gray-400 text-sm">{badge.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-gold-600/20 bg-charcoal-50 relative">
                {/* Placeholder visual — luxury home illustration */}
                <div className="absolute inset-0 bg-gradient-to-br from-charcoal-100 via-charcoal to-charcoal-100" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center px-8">
                    {/* Decorative house icon */}
                    <svg
                      viewBox="0 0 120 120"
                      className="w-32 h-32 mx-auto mb-6"
                      fill="none"
                    >
                      <path
                        d="M60 15L10 55V105H45V75H75V105H110V55L60 15Z"
                        stroke="url(#heroGold)"
                        strokeWidth="2"
                        fill="none"
                      />
                      <rect
                        x="50"
                        y="75"
                        width="20"
                        height="30"
                        stroke="url(#heroGold)"
                        strokeWidth="2"
                        fill="none"
                      />
                      <rect
                        x="30"
                        y="60"
                        width="15"
                        height="12"
                        stroke="url(#heroGold)"
                        strokeWidth="1.5"
                        fill="rgba(212,168,67,0.1)"
                      />
                      <rect
                        x="75"
                        y="60"
                        width="15"
                        height="12"
                        stroke="url(#heroGold)"
                        strokeWidth="1.5"
                        fill="rgba(212,168,67,0.1)"
                      />
                      <path
                        d="M60 15L45 5H45V28"
                        stroke="url(#heroGold)"
                        strokeWidth="1.5"
                      />
                      <defs>
                        <linearGradient
                          id="heroGold"
                          x1="10"
                          y1="15"
                          x2="110"
                          y2="105"
                        >
                          <stop stopColor="#B8860B" />
                          <stop offset="0.5" stopColor="#FFD700" />
                          <stop offset="1" stopColor="#B8860B" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <p className="text-gold-500/60 font-display text-xl">
                      Your Dream Home
                    </p>
                    <p className="text-gold-500/40 text-sm mt-1">
                      Starts Here
                    </p>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-gold-600/30 rounded-tl-lg" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-gold-600/30 rounded-br-lg" />
              </div>

              {/* Floating stat cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -left-8 top-1/4 bg-charcoal-100/90 backdrop-blur-md border border-gold-600/20 rounded-2xl p-4 shadow-gold"
              >
                <div className="text-gold-500 font-display text-2xl font-bold">
                  200+
                </div>
                <div className="text-gray-400 text-sm">Projects Completed</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -right-4 bottom-1/4 bg-charcoal-100/90 backdrop-blur-md border border-gold-600/20 rounded-2xl p-4 shadow-gold"
              >
                <div className="text-gold-500 font-display text-2xl font-bold">
                  100%
                </div>
                <div className="text-gray-400 text-sm">
                  Customer Satisfaction
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-charcoal to-transparent" />
    </section>
  );
}
