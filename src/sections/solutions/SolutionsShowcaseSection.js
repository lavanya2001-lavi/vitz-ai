"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Globe, Code2, Palette, TrendingUp, HeadphonesIcon, ChevronRight } from "lucide-react";

const COLORS = {
  // Primary
  black: "#0A0A0A",
  charcoal: "#1A1A1A",
  charcoalMid: "#222222",
  charcoalLight: "#2E2E2E",
  white: "#FFFFFF",
  // Accent — Electric Blue
  blue: "#2979FF",
  blue10: "rgba(41,121,255,0.10)",
  blue20: "rgba(41,121,255,0.20)",
  blue30: "rgba(41,121,255,0.30)",
  blue40: "rgba(41,121,255,0.40)",
  // Accent — Violet
  violet: "#7C3AED",
  violet10: "rgba(124,58,237,0.10)",
  violet20: "rgba(124,58,237,0.20)",
  violet30: "rgba(124,58,237,0.30)",
  violet40: "rgba(124,58,237,0.40)",
  // White opacity
  white90: "rgba(255,255,255,0.90)",
  white70: "rgba(255,255,255,0.70)",
  white50: "rgba(255,255,255,0.50)",
  white30: "rgba(255,255,255,0.30)",
  white15: "rgba(255,255,255,0.15)",
  white08: "rgba(255,255,255,0.08)",
  white04: "rgba(255,255,255,0.04)",
};

const services = [
  {
    id: "website-development",
    index: "01",
    label: "Website Development",
    icon: Globe,
    title: "Website Development",
    description: "Build credibility, establish digital presence, and create modern conversion-focused experiences that turn visitors into customers.",
    pills: ["Corporate Websites", "Landing Pages", "Portfolio Websites", "Business Websites"],
    benefits: ["Brand Credibility", "Better Online Presence", "Responsive Design", "Fast Performance"],
    glow: COLORS.blue,
  },
  {
    id: "web-app-development",
    index: "02",
    label: "Web & App Development",
    icon: Code2,
    title: "Web & App Development",
    description: "Scalable systems designed to improve operations, streamline workflows, and power modern business management at any scale.",
    pills: ["Web Applications", "CRM Systems", "Dashboard Systems", "Mobile Applications"],
    benefits: ["Scalability", "Automation", "Operational Efficiency", "Digital Transformation"],
    glow: COLORS.violet,
  },
  {
    id: "branding-creative",
    index: "03",
    label: "Branding & Creative",
    icon: Palette,
    title: "Branding & Creative",
    description: "Create a memorable visual identity that strengthens brand recognition and positions your business for premium market placement.",
    pills: ["Brand Identity", "Logo Design", "Brand Guidelines", "Marketing Creatives"],
    benefits: ["Brand Recognition", "Premium Positioning", "Consistency", "Trust"],
    glow: COLORS.blue,
  },
  {
    id: "marketing-growth",
    index: "04",
    label: "Marketing & Growth",
    icon: TrendingUp,
    title: "Marketing & Growth",
    description: "Increase visibility, generate qualified leads, and accelerate business growth with data-driven strategies that deliver measurable results.",
    pills: ["SEO", "Performance Marketing", "Lead Generation", "Campaign Management"],
    benefits: ["Customer Acquisition", "Brand Visibility", "Revenue Growth", "Measurable ROI"],
    glow: COLORS.violet,
  },
  {
    id: "sales-support",
    index: "05",
    label: "Sales & Support",
    icon: HeadphonesIcon,
    title: "Sales & Support Infrastructure",
    description: "Build operational systems that support scaling, strengthen customer relationships, and create efficient revenue pipelines.",
    pills: ["Sales Support Teams", "Customer Support", "Business Operations", "Sales Enablement"],
    benefits: ["Better Operations", "Customer Retention", "Sales Efficiency", "Scalable Support"],
    glow: COLORS.blue,
  },
];

export default function SolutionsShowcaseSection() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section
      className="relative text-white overflow-hidden"
      style={{ minHeight: "100vh", background: COLORS.black }}
    >
      {/* Ambient glow — top right */}
      <AnimatePresence>
        <motion.div
          key={current.id + "-glow"}
          className="pointer-events-none absolute rounded-full blur-3xl"
          style={{ width: 600, height: 600, top: "5%", right: "-12%", background: current.glow, opacity: 0.10 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.10 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>

      {/* Ambient glow — bottom left */}
      <div
        className="pointer-events-none absolute rounded-full blur-3xl"
        style={{ width: 400, height: 400, bottom: "-8%", left: "-6%", background: COLORS.violet, opacity: 0.07 }}
      />

      {/* Section header */}
      <div className="relative z-10 px-8 md:px-16 lg:px-24 pt-24 pb-16 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2.5 mb-4">
            <div className="h-px w-8" style={{ background: COLORS.blue }} />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase" style={{ color: COLORS.blue }}>
              Our Services
            </span>
          </div>

          <h2
            className="text-4xl md:text-6xl font-bold tracking-tight mb-5"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif", color: COLORS.white }}
          >
            Solutions Built for{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Scale
            </span>
          </h2>

          <p className="text-lg md:text-xl max-w-2xl leading-relaxed" style={{ color: COLORS.white50 }}>
            From digital presence to operational infrastructure — every service crafted to move your business forward.
          </p>
        </motion.div>
      </div>

      {/* Layout */}
      <div className="relative z-10 px-8 md:px-16 lg:px-24 pb-20 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16 lg:gap-24">

          {/* LEFT: sticky nav */}
          <div className="md:w-64 flex-shrink-0">
            <div className="md:sticky md:top-24">
              <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible">
                {services.map((s, i) => {
                  const isActive = active === i;
                  const Icon = s.icon;
                  return (
                    <motion.button
                      key={s.id}
                      onClick={() => setActive(i)}
                      className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-left focus:outline-none whitespace-nowrap md:whitespace-normal"
                      style={{
                        background: isActive ? COLORS.charcoalMid : "transparent",
                        border: `1px solid ${isActive ? COLORS.blue30 : "transparent"}`,
                        transition: "all 0.2s ease",
                      }}
                      whileHover={{ background: COLORS.charcoal }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Active bar */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            className="hidden md:block absolute left-0 top-2 bottom-2 w-0.5 rounded-full"
                            style={{ background: `linear-gradient(to bottom, ${COLORS.blue}, ${COLORS.violet})` }}
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            exit={{ scaleY: 0 }}
                            transition={{ duration: 0.2 }}
                          />
                        )}
                      </AnimatePresence>

                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300"
                        style={{
                          background: isActive
                            ? `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`
                            : COLORS.charcoalLight,
                        }}
                      >
                        <Icon size={13} style={{ color: isActive ? COLORS.white : COLORS.white30 }} />
                      </div>

                      <div className="hidden md:block flex-1 min-w-0">
                        <span
                          className="text-[10px] font-semibold tracking-widest block"
                          style={{ color: isActive ? COLORS.blue : COLORS.white30 }}
                        >
                          {s.index}
                        </span>
                        <span
                          className="text-sm leading-tight block truncate"
                          style={{ color: isActive ? COLORS.white : COLORS.white50 }}
                        >
                          {s.label}
                        </span>
                      </div>

                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            className="hidden md:block flex-shrink-0"
                            initial={{ opacity: 0, x: -4 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                          >
                            <ChevronRight size={12} style={{ color: COLORS.blue }} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </nav>

              {/* Progress */}
              <div className="hidden md:flex items-center gap-2 mt-5 px-3">
                <span className="text-[10px]" style={{ color: COLORS.white30 }}>
                  {String(active + 1).padStart(2, "0")}
                </span>
                <div
                  className="flex-1 h-px overflow-hidden rounded-full"
                  style={{ background: COLORS.charcoalLight }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(to right, ${COLORS.blue}, ${COLORS.violet})` }}
                    animate={{ width: `${((active + 1) / services.length) * 100}%` }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  />
                </div>
                <span className="text-[10px]" style={{ color: COLORS.white30 }}>
                  {String(services.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: content panel */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="max-w-4xl">
                  <div className="flex flex-col gap-6">

                    {/* Title + description */}
                    <div
                      className="rounded-2xl p-8 relative overflow-hidden"
                      style={{
                        background: COLORS.charcoal,
                        border: `1px solid ${COLORS.blue20}`,
                        boxShadow: `0 0 30px rgba(41,121,255,0.08), 0 0 60px rgba(124,58,237,0.06)`,
                      }}
                    >
                      <div
                        className="absolute top-0 right-0 w-48 h-48 blur-3xl rounded-full pointer-events-none"
                        style={{ background: current.glow, opacity: 0.10, transform: "translate(30%,-30%)" }}
                      />
                      <span
                        className="text-xs font-bold tracking-[0.2em] uppercase px-2.5 py-1.5 rounded-full border inline-block mb-5"
                        style={{ color: COLORS.blue, borderColor: COLORS.blue30, background: COLORS.blue10 }}
                      >
                        {current.index}
                      </span>
                      <h3
                        className="text-3xl lg:text-4xl font-bold mb-4 leading-tight"
                        style={{ fontFamily: "'DM Serif Display', Georgia, serif", color: COLORS.white }}
                      >
                        {current.title}
                      </h3>
                      <p className="text-base lg:text-lg leading-relaxed" style={{ color: COLORS.white70 }}>
                        {current.description}
                      </p>
                    </div>

                    {/* Pills */}
                    <div
                      className="rounded-2xl p-7"
                      style={{ background: COLORS.charcoal, border: `1px solid ${COLORS.white08}` }}
                    >
                      <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: COLORS.white30 }}>
                        What We Deliver
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {current.pills.map((pill, i) => (
                          <motion.span
                            key={pill}
                            className="px-4 py-2.5 rounded-full text-sm font-medium cursor-default"
                            style={{
                              background: COLORS.charcoalLight,
                              border: `1px solid ${COLORS.white15}`,
                              color: COLORS.white70,
                            }}
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            whileHover={{
                              background: COLORS.blue10,
                              borderColor: COLORS.blue40,
                              color: COLORS.white,
                            }}
                          >
                            {pill}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div
                      className="rounded-2xl p-7"
                      style={{ background: COLORS.charcoal, border: `1px solid ${COLORS.white08}` }}
                    >
                      <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: COLORS.white30 }}>
                        Key Benefits
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {current.benefits.map((b, i) => (
                          <motion.div
                            key={b}
                            className="flex items-start gap-3 p-4 rounded-xl"
                            style={{
                              background: COLORS.charcoalMid,
                              border: `1px solid ${COLORS.white08}`,
                            }}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.06 }}
                            whileHover={{
                              background: COLORS.violet10,
                              borderColor: COLORS.violet30,
                              boxShadow: `0 0 20px rgba(124,58,237,0.12)`,
                            }}
                          >
                            <div
                              className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5"
                              style={{ background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})` }}
                            />
                            <span className="text-sm font-medium" style={{ color: COLORS.white90 }}>
                              {b}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <motion.button
                      className="flex items-center justify-between w-full px-6 py-5 rounded-2xl text-base font-semibold"
                      style={{
                        background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`,
                        color: COLORS.white,
                        boxShadow: `0 0 30px rgba(41,121,255,0.20), 0 0 60px rgba(124,58,237,0.15)`,
                      }}
                      whileHover={{
                        scale: 1.015,
                        boxShadow: `0 0 40px rgba(41,121,255,0.30), 0 0 80px rgba(124,58,237,0.25)`,
                      }}
                      whileTap={{ scale: 0.985 }}
                    >
                      <span>Explore {current.title}</span>
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{ background: COLORS.white15 }}
                      >
                        <ArrowUpRight size={14} />
                      </div>
                    </motion.button>

                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Bottom divider */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(to right, transparent, ${COLORS.blue30}, ${COLORS.violet30}, transparent)`,
        }}
      />
    </section>
  );
}