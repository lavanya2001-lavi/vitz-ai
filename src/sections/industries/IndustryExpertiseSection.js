"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse,
  Rocket,
  Building2,
  Home,
  GraduationCap,
  ShoppingBag,
  Globe2,
  ChevronRight,
  AlertCircle,
  Lightbulb,
  Layers,
} from "lucide-react";

const COLORS = {
  black: "#0A0A0A",
  charcoal: "#1A1A1A",
  charcoalMid: "#222222",
  charcoalLight: "#2E2E2E",
  white: "#FFFFFF",
  blue: "#2979FF",
  blue08: "rgba(41,121,255,0.08)",
  blue10: "rgba(41,121,255,0.10)",
  blue15: "rgba(41,121,255,0.15)",
  blue20: "rgba(41,121,255,0.20)",
  blue30: "rgba(41,121,255,0.30)",
  blue40: "rgba(41,121,255,0.40)",
  violet: "#7C3AED",
  violet08: "rgba(124,58,237,0.08)",
  violet10: "rgba(124,58,237,0.10)",
  violet15: "rgba(124,58,237,0.15)",
  violet20: "rgba(124,58,237,0.20)",
  violet30: "rgba(124,58,237,0.30)",
  white90: "rgba(255,255,255,0.90)",
  white70: "rgba(255,255,255,0.70)",
  white50: "rgba(255,255,255,0.50)",
  white30: "rgba(255,255,255,0.30)",
  white15: "rgba(255,255,255,0.15)",
  white10: "rgba(255,255,255,0.10)",
  white08: "rgba(255,255,255,0.08)",
  white04: "rgba(255,255,255,0.04)",
  white03: "rgba(255,255,255,0.03)",
};

const INDUSTRIES = [
  {
    id: "healthcare",
    icon: HeartPulse,
    label: "Healthcare",
    description:
      "Helping healthcare providers improve patient engagement, streamline operations, and build stronger digital experiences.",
    challenges: ["Patient acquisition", "Appointment management", "Manual workflows", "Digital visibility"],
    helps: ["Healthcare websites", "Patient automation systems", "CRM integrations", "WhatsApp workflows"],
    solutions: ["Website Development", "AI Automation", "Marketing & Growth"],
  },
  {
    id: "startups",
    icon: Rocket,
    label: "Startups",
    description:
      "Helping startups launch faster, build credibility, and create scalable systems for growth.",
    challenges: ["Limited resources", "Brand visibility", "Customer acquisition", "Scaling operations"],
    helps: ["MVP development", "Brand identity", "Growth marketing", "Digital infrastructure"],
    solutions: ["Branding & Creative", "Web & App Development", "Marketing & Growth"],
  },
  {
    id: "smes",
    icon: Building2,
    label: "SMEs",
    description:
      "Supporting growing businesses with automation, sales systems, and operational efficiency.",
    challenges: ["Operational inefficiencies", "Lead management", "Sales bottlenecks", "Scaling limitations"],
    helps: ["CRM implementation", "Business automation", "Sales support", "Growth systems"],
    solutions: ["AI Automation", "CRM Systems", "Sales Infrastructure"],
  },
  {
    id: "real-estate",
    icon: Home,
    label: "Real Estate",
    description:
      "Helping real estate businesses generate, nurture, and convert leads more effectively.",
    challenges: ["Lead conversion", "Follow-up management", "Brand credibility", "Client nurturing"],
    helps: ["Property websites", "Lead automation", "CRM systems", "Marketing funnels"],
    solutions: ["Website Development", "Marketing & Growth", "AI Automation"],
  },
  {
    id: "education",
    icon: GraduationCap,
    label: "Education",
    description:
      "Helping educational institutions modernize communication and improve student acquisition.",
    challenges: ["Student acquisition", "Communication gaps", "Enrollment management", "Digital experience"],
    helps: ["Education platforms", "Automated communication", "Lead nurturing", "Digital marketing"],
    solutions: ["Web Platforms", "Automation", "Marketing"],
  },
  {
    id: "retail",
    icon: ShoppingBag,
    label: "Retail",
    description:
      "Helping retail businesses improve visibility, engagement, and customer retention.",
    challenges: ["Customer retention", "Online visibility", "Sales growth", "Customer engagement"],
    helps: ["E-commerce solutions", "Marketing automation", "Customer engagement systems", "Growth campaigns"],
    solutions: ["Marketing & Growth", "Automation", "Web Development"],
  },
  {
    id: "international",
    icon: Globe2,
    label: "International",
    description:
      "Supporting businesses expanding across markets with scalable systems and growth infrastructure.",
    challenges: ["Global expansion", "Multi-market operations", "Brand consistency", "Scalable systems"],
    helps: ["International-standard platforms", "Automation systems", "Growth infrastructure", "Scalable technology"],
    solutions: ["Web & App Development", "Branding", "Sales Infrastructure"],
  },
];

export default function IndustryExpertiseSection() {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const current = INDUSTRIES[active];

  const handleSelect = (i) => {
    setActive(i);
    setMobileOpen(false);
  };

  return (
    <section
      className="relative overflow-hidden py-12 md:py-16 lg:py-20"
      style={{ background: COLORS.black }}
    >
      {/* Ambient glows */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] md:h-[700px] md:w-[700px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[180px]"
        style={{ background: `rgba(41,121,255,0.05)` }}
      />
      <div
        className="pointer-events-none absolute top-0 right-0 h-[300px] w-[300px] md:h-[400px] md:w-[400px] rounded-full blur-[120px]"
        style={{ background: `rgba(124,58,237,0.07)` }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[200px] w-[200px] md:h-[300px] md:w-[300px] rounded-full blur-[100px]"
        style={{ background: `rgba(41,121,255,0.06)` }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">

        {/* Header */}
        <div className="mb-12 md:mb-20 text-center">
          <span
            className="text-xs font-semibold uppercase tracking-[0.3em]"
            style={{ color: COLORS.blue }}
          >
            Industry Expertise
          </span>
          <h2
            className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-tight"
            style={{ color: COLORS.white }}
          >
            Built For Your{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Industry
            </span>
          </h2>
          <p
            className="mx-auto mt-4 md:mt-6 max-w-2xl text-base md:text-lg leading-relaxed px-2"
            style={{ color: COLORS.white50 }}
          >
            Every industry has unique challenges. We deliver tailored growth ecosystems
            built around your specific operational and market needs.
          </p>
        </div>

        {/* ── Mobile: dropdown industry picker ── */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl"
            style={{
              background: COLORS.blue10,
              border: `1px solid ${COLORS.blue30}`,
            }}
          >
            <div className="flex items-center gap-3">
              {(() => { const Icon = current.icon; return <Icon size={16} style={{ color: COLORS.blue }} />; })()}
              <span className="text-sm font-semibold" style={{ color: COLORS.white }}>
                {current.label}
              </span>
            </div>
            <motion.div
              animate={{ rotate: mobileOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronRight size={16} style={{ color: COLORS.blue }} />
            </motion.div>
          </button>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
                transition={{ duration: 0.2 }}
                className="mt-2 rounded-2xl overflow-hidden"
                style={{ background: COLORS.charcoal, border: `1px solid ${COLORS.white08}` }}
              >
                {INDUSTRIES.map((ind, i) => {
                  const Icon = ind.icon;
                  const isActive = active === i;
                  return (
                    <button
                      key={ind.id}
                      onClick={() => handleSelect(i)}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-200"
                      style={{
                        background: isActive ? COLORS.blue10 : "transparent",
                        borderBottom: i < INDUSTRIES.length - 1 ? `1px solid ${COLORS.white04}` : "none",
                      }}
                    >
                      <Icon size={15} style={{ color: isActive ? COLORS.blue : COLORS.white30 }} />
                      <span
                        className="text-sm font-medium"
                        style={{ color: isActive ? COLORS.white : COLORS.white50 }}
                      >
                        {ind.label}
                      </span>
                      {isActive && (
                        <ChevronRight size={12} className="ml-auto" style={{ color: COLORS.blue }} />
                      )}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Desktop + Tablet layout ── */}
        <div className="grid gap-6 lg:gap-8 lg:grid-cols-[260px_1fr] xl:grid-cols-[280px_1fr] items-start">

          {/* LEFT: sticky nav — desktop only */}
          <div className="hidden lg:block lg:sticky lg:top-24">
            <nav className="flex flex-col gap-1.5">
              {INDUSTRIES.map((ind, i) => {
                const Icon = ind.icon;
                const isActive = active === i;
                return (
                  <motion.button
                    key={ind.id}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className="relative flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left focus:outline-none transition-all duration-300"
                    style={{
                      background: isActive ? COLORS.blue10 : "transparent",
                      border: `1px solid ${isActive ? COLORS.blue30 : "transparent"}`,
                      boxShadow: isActive ? `0 0 20px rgba(41,121,255,0.08)` : "none",
                    }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full"
                          style={{ background: `linear-gradient(to bottom, ${COLORS.blue}, ${COLORS.violet})` }}
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          exit={{ scaleY: 0 }}
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </AnimatePresence>

                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                      style={{
                        background: isActive
                          ? `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`
                          : COLORS.charcoalLight,
                      }}
                    >
                      <Icon size={15} style={{ color: isActive ? COLORS.white : COLORS.white30 }} />
                    </div>

                    <span
                      className="text-sm font-semibold flex-1 min-w-0 truncate"
                      style={{ color: isActive ? COLORS.white : COLORS.white50 }}
                    >
                      {ind.label}
                    </span>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                        >
                          <ChevronRight size={13} style={{ color: COLORS.blue }} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </nav>

            {/* Progress bar */}
            <div className="flex items-center gap-2 mt-5 px-4">
              <span className="text-[10px]" style={{ color: COLORS.white30 }}>
                {String(active + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 h-px overflow-hidden rounded-full" style={{ background: COLORS.charcoalLight }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(to right, ${COLORS.blue}, ${COLORS.violet})` }}
                  animate={{ width: `${((active + 1) / INDUSTRIES.length) * 100}%` }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </div>
              <span className="text-[10px]" style={{ color: COLORS.white30 }}>
                {String(INDUSTRIES.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* RIGHT: content panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative overflow-hidden rounded-2xl md:rounded-[28px] lg:rounded-[32px] p-6 sm:p-8 md:p-10"
              style={{
                background: COLORS.charcoal,
                border: `1px solid ${COLORS.white08}`,
                boxShadow: `0 0 60px rgba(41,121,255,0.05), 0 0 100px rgba(124,58,237,0.04)`,
              }}
            >
              {/* Corner glows */}
              <div
                className="pointer-events-none absolute top-0 right-0 h-40 w-40 md:h-52 md:w-52 rounded-full blur-3xl"
                style={{ background: `rgba(124,58,237,0.10)`, transform: "translate(30%,-30%)" }}
              />
              <div
                className="pointer-events-none absolute bottom-0 left-0 h-32 w-32 md:h-40 md:w-40 rounded-full blur-3xl"
                style={{ background: `rgba(41,121,255,0.08)`, transform: "translate(-30%,30%)" }}
              />

              {/* Large bg number — hidden on small screens */}
              <div
                className="pointer-events-none select-none absolute right-6 top-2 text-[100px] sm:text-[140px] md:text-[160px] font-bold leading-none hidden sm:block"
                style={{ color: COLORS.white04 }}
              >
                {String(active + 1).padStart(2, "0")}
              </div>

              <div className="relative z-10">

                {/* Title row */}
                <div className="flex items-center gap-3 md:gap-4 mb-5 md:mb-6">
                  <div
                    className="w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})` }}
                  >
                    {(() => { const Icon = current.icon; return <Icon size={20} style={{ color: COLORS.white }} />; })()}
                  </div>
                  <div>
                    <p
                      className="text-[10px] font-semibold uppercase tracking-[0.25em]"
                      style={{ color: COLORS.blue }}
                    >
                      Industry
                    </p>
                    <h3
                      className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight"
                      style={{ color: COLORS.white }}
                    >
                      {current.label}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p
                  className="text-sm sm:text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-2xl"
                  style={{ color: COLORS.white70 }}
                >
                  {current.description}
                </p>

                {/* Three columns — stack on mobile, 3-col on md+ */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">

                  {/* Challenges */}
                  <div
                    className="rounded-xl md:rounded-2xl p-5 md:p-6"
                    style={{ background: COLORS.charcoalMid, border: `1px solid ${COLORS.white08}` }}
                  >
                    <div className="flex items-center gap-2.5 mb-4 md:mb-5">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `rgba(41,121,255,0.15)` }}
                      >
                        <AlertCircle size={13} style={{ color: COLORS.blue }} />
                      </div>
                      <span
                        className="text-xs font-bold uppercase tracking-[0.2em]"
                        style={{ color: COLORS.white50 }}
                      >
                        Challenges
                      </span>
                    </div>
                    <ul className="space-y-2.5 md:space-y-3">
                      {current.challenges.map((c) => (
                        <li key={c} className="flex items-start gap-2.5">
                          <div
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                            style={{ background: COLORS.blue }}
                          />
                          <span className="text-xs md:text-sm" style={{ color: COLORS.white70 }}>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* How Vitz Helps */}
                  <div
                    className="rounded-xl md:rounded-2xl p-5 md:p-6"
                    style={{ background: COLORS.charcoalMid, border: `1px solid ${COLORS.white08}` }}
                  >
                    <div className="flex items-center gap-2.5 mb-4 md:mb-5">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `rgba(124,58,237,0.15)` }}
                      >
                        <Lightbulb size={13} style={{ color: COLORS.violet }} />
                      </div>
                      <span
                        className="text-xs font-bold uppercase tracking-[0.2em]"
                        style={{ color: COLORS.white50 }}
                      >
                        How We Help
                      </span>
                    </div>
                    <ul className="space-y-2.5 md:space-y-3">
                      {current.helps.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <div
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                            style={{ background: COLORS.violet }}
                          />
                          <span className="text-xs md:text-sm" style={{ color: COLORS.white70 }}>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions */}
                  <div
                    className="rounded-xl md:rounded-2xl p-5 md:p-6 sm:col-span-2 md:col-span-1"
                    style={{ background: COLORS.charcoalMid, border: `1px solid ${COLORS.white08}` }}
                  >
                    <div className="flex items-center gap-2.5 mb-4 md:mb-5">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `linear-gradient(135deg, rgba(41,121,255,0.15), rgba(124,58,237,0.15))` }}
                      >
                        <Layers size={13} style={{ color: COLORS.blue }} />
                      </div>
                      <span
                        className="text-xs font-bold uppercase tracking-[0.2em]"
                        style={{ color: COLORS.white50 }}
                      >
                        Solutions
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 md:gap-2.5">
                      {current.solutions.map((s) => (
                        <motion.div
                          key={s}
                          className="rounded-lg md:rounded-xl px-3.5 py-2 md:py-2.5 text-xs md:text-sm font-medium cursor-default"
                          style={{
                            background: COLORS.blue08,
                            border: `1px solid ${COLORS.blue20}`,
                            color: COLORS.white90,
                          }}
                          whileHover={{
                            background: COLORS.blue15,
                            borderColor: COLORS.blue40,
                            boxShadow: `0 0 16px rgba(41,121,255,0.15)`,
                          }}
                        >
                          {s}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div
                  className="mt-6 md:mt-8 pt-6 md:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  style={{ borderTop: `1px solid ${COLORS.white08}` }}
                >
                  <p
                    className="text-xs uppercase tracking-[0.3em]"
                    style={{ color: COLORS.white30 }}
                  >
                    Tailored for {current.label}
                  </p>
                  <motion.button
                    className="w-full sm:w-auto rounded-full px-5 md:px-6 py-2.5 md:py-3 text-sm font-semibold"
                    style={{
                      background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`,
                      color: COLORS.white,
                      boxShadow: `0 0 20px rgba(41,121,255,0.20), 0 0 40px rgba(124,58,237,0.12)`,
                    }}
                    whileHover={{
                      scale: 1.03,
                      boxShadow: `0 0 30px rgba(41,121,255,0.30), 0 0 60px rgba(124,58,237,0.20)`,
                    }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Explore {current.label} Solutions
                  </motion.button>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}