"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Rocket,
  Layers3,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";

const COLORS = {
  black: "#0A0A0A",
  charcoal: "#1A1A1A",
  charcoalMid: "#222222",
  charcoalLight: "#2E2E2E",
  white: "#FFFFFF",
  blue: "#2979FF",
  blue10: "rgba(41,121,255,0.10)",
  blue15: "rgba(41,121,255,0.15)",
  blue20: "rgba(41,121,255,0.20)",
  blue30: "rgba(41,121,255,0.30)",
  blue40: "rgba(41,121,255,0.40)",
  blue50: "rgba(41,121,255,0.50)",
  violet: "#7C3AED",
  violet10: "rgba(124,58,237,0.10)",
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

const JOURNEY = [
  {
    icon: Rocket,
    title: "Launch",
    description:
      "Build a strong digital foundation with branding, websites, and positioning.",
    services: [
      "Brand Identity",
      "Logo Design",
      "Corporate Websites",
      "Landing Pages",
      "Business Websites",
    ],
  },
  {
    icon: Layers3,
    title: "Build",
    description:
      "Create scalable technology systems that support business operations.",
    services: [
      "Web Applications",
      "CRM Systems",
      "Dashboard Systems",
      "Custom Platforms",
      "Mobile Applications",
    ],
  },
  {
    icon: Sparkles,
    title: "Automate",
    description:
      "Eliminate repetitive work and improve efficiency with AI-driven systems.",
    services: [
      "AI Chatbots",
      "WhatsApp Automation",
      "CRM Automation",
      "Workflow Automation",
      "AI Integrations",
    ],
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description:
      "Accelerate growth through visibility, acquisition, and performance marketing.",
    services: [
      "SEO",
      "Social Media Marketing",
      "Performance Marketing",
      "Lead Generation",
      "Campaign Management",
    ],
  },
  {
    icon: Trophy,
    title: "Grow",
    description:
      "Strengthen operations with support systems designed for long-term success.",
    services: [
      "Sales Support Teams",
      "Customer Support Teams",
      "Business Operations",
      "Sales Enablement",
      "Growth Strategy",
    ],
  },
];

export default function ListSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      className="relative overflow-hidden py-16 md:py-20"
      style={{ background: COLORS.black }}
    >
      {/* Center ambient glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[220px] pointer-events-none"
        style={{ background: `rgba(41,121,255,0.05)` }}
      />
      {/* Violet corner glow */}
      <div
        className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: `rgba(124,58,237,0.07)` }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        {/* Header */}
        <div className="mb-20 text-center">
          <span
            className="text-xs font-semibold uppercase tracking-[0.3em]"
            style={{ color: COLORS.blue }}
          >
            Growth Ecosystem
          </span>

          <h2
            className="mt-5 text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em]"
            style={{ color: COLORS.white }}
          >
            From Launch To{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Growth
            </span>
          </h2>

          <p
            className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed"
            style={{ color: COLORS.white50 }}
          >
            Our solutions are not isolated services. Every solution is designed
            to help businesses launch, build, automate, scale, and grow through
            one connected ecosystem.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
          {/* Left Navigation */}
          <div className="space-y-4">
            {JOURNEY.map((item, index) => {
              const Icon = item.icon;
              const isActive = active === index;

              return (
                <button
                  key={item.title}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className="group flex w-full items-center gap-4 rounded-2xl px-5 py-5 text-left transition-all duration-300"
                  style={{
                    border: `1px solid ${isActive ? COLORS.blue30 : COLORS.white10}`,
                    background: isActive ? COLORS.blue10 : COLORS.white03,
                  }}
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300"
                    style={{
                      background: isActive ? COLORS.blue15 : COLORS.white04,
                    }}
                  >
                    <Icon
                      className="h-5 w-5 transition-colors"
                      style={{ color: isActive ? COLORS.blue : COLORS.white30 }}
                    />
                  </div>

                  <div className="flex flex-col">
                    <span
                      className="text-lg font-semibold transition-colors"
                      style={{ color: isActive ? COLORS.white : COLORS.white50 }}
                    >
                      {item.title}
                    </span>
                    <span
                      className="text-xs uppercase tracking-[0.2em]"
                      style={{ color: COLORS.white30 }}
                    >
                      Stage {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Content */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden rounded-[36px] p-8 md:p-12 backdrop-blur-xl"
            style={{
              border: `1px solid ${COLORS.white10}`,
              background: COLORS.charcoal,
              boxShadow: `0 0 40px rgba(41,121,255,0.06), 0 0 80px rgba(124,58,237,0.04)`,
            }}
          >
            {/* Ambient glows */}
            <div
              className="absolute right-0 top-0 h-48 w-48 rounded-full blur-3xl pointer-events-none"
              style={{ background: `rgba(124,58,237,0.12)` }}
            />
            <div
              className="absolute left-0 bottom-0 h-48 w-48 rounded-full blur-3xl pointer-events-none"
              style={{ background: `rgba(41,121,255,0.08)` }}
            />

            {/* Background Number */}
            <div
              className="absolute right-6 top-0 text-[180px] font-bold leading-none pointer-events-none select-none"
              style={{ color: COLORS.white04 }}
            >
              {String(active + 1).padStart(2, "0")}
            </div>

            <div className="relative z-10">
              <span
                className="text-xs font-semibold uppercase tracking-[0.3em]"
                style={{ color: COLORS.blue }}
              >
                Stage {String(active + 1).padStart(2, "0")}
              </span>

              <h3
                className="mt-5 text-4xl md:text-6xl font-bold tracking-tight"
                style={{ color: COLORS.white }}
              >
                {JOURNEY[active].title}
              </h3>

              <p
                className="mt-6 max-w-2xl text-lg leading-relaxed"
                style={{ color: COLORS.white70 }}
              >
                {JOURNEY[active].description}
              </p>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {JOURNEY[active].services.map((service) => (
                  <motion.div
                    key={service}
                    className="rounded-xl px-4 py-3 text-sm transition-all duration-300 cursor-default"
                    style={{
                      border: `1px solid ${COLORS.white10}`,
                      background: COLORS.charcoalMid,
                      color: COLORS.white90,
                    }}
                    whileHover={{
                      background: COLORS.blue10,
                      borderColor: COLORS.blue30,
                      boxShadow: `0 0 20px rgba(41,121,255,0.10)`,
                    }}
                  >
                    {service}
                  </motion.div>
                ))}
              </div>

              <div
                className="mt-10 border-t pt-8"
                style={{ borderColor: COLORS.white08 }}
              >
                <p
                  className="text-sm uppercase tracking-[0.3em]"
                  style={{ color: COLORS.blue }}
                >
                  Business Growth Solution
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}