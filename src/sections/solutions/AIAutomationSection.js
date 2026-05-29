"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  MessageSquare,
  Database,
  Workflow,
  Cpu,
  Briefcase,
} from "lucide-react";

const COLORS = {
  black: "#0A0A0A",
  charcoal: "#1A1A1A",
  charcoalMid: "#222222",
  charcoalLight: "#2E2E2E",
  white: "#FFFFFF",
  blue: "#2979FF",
  blue10: "rgba(41,121,255,0.10)",
  blue20: "rgba(41,121,255,0.20)",
  blue30: "rgba(41,121,255,0.30)",
  blue40: "rgba(41,121,255,0.40)",
  violet: "#7C3AED",
  violet10: "rgba(124,58,237,0.10)",
  violet20: "rgba(124,58,237,0.20)",
  violet30: "rgba(124,58,237,0.30)",
  violet40: "rgba(124,58,237,0.40)",
  white90: "rgba(255,255,255,0.90)",
  white70: "rgba(255,255,255,0.70)",
  white50: "rgba(255,255,255,0.50)",
  white30: "rgba(255,255,255,0.30)",
  white15: "rgba(255,255,255,0.15)",
  white10: "rgba(255,255,255,0.10)",
  white08: "rgba(255,255,255,0.08)",
  white04: "rgba(255,255,255,0.04)",
};

const ITEMS = [
  {
    icon: Bot,
    title: "AI Chatbots",
    description:
      "24/7 intelligent assistants that handle support, lead qualification, and customer engagement.",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Automation",
    description:
      "Automate conversations, follow-ups, reminders, and customer interactions at scale.",
  },
  {
    icon: Database,
    title: "CRM Automation",
    description:
      "Connect customer data, automate pipelines, and improve relationship management.",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Eliminate repetitive tasks and create efficient business processes.",
  },
  {
    icon: Cpu,
    title: "AI Integrations",
    description:
      "Integrate AI directly into your existing tools, systems, and workflows.",
  },
  {
    icon: Briefcase,
    title: "Business Support Systems",
    description:
      "AI-powered operational support designed to improve efficiency and decision-making.",
  },
];

export default function AIAutomationSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      className="relative overflow-hidden py-16 md:py-20"
      style={{ background: COLORS.black }}
    >
      {/* Brand Glow — center */}
      <div
        className="absolute left-1/2 top-1/2 h-[800px] w-[800px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[180px] pointer-events-none"
        style={{ background: `rgba(41,121,255,0.06)` }}
      />
      {/* Violet bottom glow */}
      <div
        className="absolute bottom-0 right-0 h-[400px] w-[400px] max-w-[100vw] max-h-[100vw] rounded-full blur-[120px] pointer-events-none"
        style={{ background: `rgba(124,58,237,0.07)` }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        {/* Header */}
        <div className="mx-auto mb-24 max-w-3xl text-center">
          <span
            className="text-xs font-semibold uppercase tracking-[0.3em]"
            style={{ color: COLORS.blue }}
          >
            AI & Automation Solutions
          </span>

          <h2
            className="mt-5 text-4xl md:text-6xl font-bold tracking-[-0.04em]"
            style={{ color: COLORS.white }}
          >
            Intelligent Systems.
            <br />
            <span
              style={{
                background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Automated Growth.
            </span>
          </h2>

          <p
            className="mt-6 text-lg leading-relaxed"
            style={{ color: COLORS.white50 }}
          >
            Save time, improve efficiency, automate operations, and create
            smarter customer experiences through one connected automation
            ecosystem.
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1fr_420px] items-center">
          {/* Ecosystem Diagram */}
          <div className="relative flex items-center justify-center min-h-[600px]">
            {/* Orbit Ring 1 */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute h-64 w-64 rounded-full"
              style={{ border: `1px solid rgba(41,121,255,0.18)` }}
            />
            {/* Orbit Ring 2 */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute h-80 w-80 rounded-full"
              style={{ border: `1px solid rgba(124,58,237,0.12)` }}
            />

            {/* Center Core */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute z-20 flex h-36 w-36 flex-col items-center justify-center rounded-full backdrop-blur-xl"
              style={{
                border: `1px solid rgba(41,121,255,0.35)`,
                background: COLORS.blue10,
              }}
            >
              <span
                className="text-[10px] uppercase tracking-[0.25em]"
                style={{ color: COLORS.blue }}
              >
                Core
              </span>
              <h3 className="mt-1 text-xl font-bold" style={{ color: COLORS.white }}>
                AI
              </h3>
              <p
                className="mt-1 px-3 text-center text-xs leading-relaxed"
                style={{ color: COLORS.white50 }}
              >
                Business Automation Ecosystem
              </p>
            </motion.div>

            {/* Connector Lines */}
            <div
              className="absolute left-1/2 top-[110px] h-[110px] w-px -translate-x-1/2"
              style={{ background: `rgba(41,121,255,0.25)` }}
            />
            <div
              className="absolute left-1/2 bottom-[110px] h-[110px] w-px -translate-x-1/2"
              style={{ background: `rgba(41,121,255,0.25)` }}
            />
            <div
              className="absolute left-[110px] top-1/2 h-px w-[140px] -translate-y-1/2"
              style={{ background: `rgba(124,58,237,0.25)` }}
            />
            <div
              className="absolute right-[110px] top-1/2 h-px w-[140px] -translate-y-1/2"
              style={{ background: `rgba(124,58,237,0.25)` }}
            />

            {/* Nodes */}
            {ITEMS.map((item, index) => {
              const Icon = item.icon;
              const positions = [
                "top-4 left-1/2 -translate-x-1/2",
                "top-28 right-8",
                "bottom-28 right-8",
                "bottom-4 left-1/2 -translate-x-1/2",
                "bottom-28 left-8",
                "top-28 left-8",
              ];
              const isActive = active === index;

              return (
                <button
                  key={item.title}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className={`absolute ${positions[index]} z-10`}
                >
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-2xl transition-all duration-500"
                    style={{
                      border: `1px solid ${isActive ? COLORS.blue40 : COLORS.white10}`,
                      background: isActive ? COLORS.blue10 : COLORS.white04,
                      transform: isActive ? "scale(1.10)" : "scale(1)",
                      boxShadow: isActive
                        ? `0 0 30px rgba(41,121,255,0.20), 0 0 60px rgba(124,58,237,0.10)`
                        : "none",
                    }}
                  >
                    <Icon
                      className="h-6 w-6 transition-colors duration-300"
                      style={{ color: isActive ? COLORS.blue : COLORS.white30 }}
                    />
                  </div>
                  <span
                    className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap text-xs font-medium transition-colors duration-300"
                    style={{ color: isActive ? COLORS.white : COLORS.white30 }}
                  >
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Content Panel */}
          <div
            className="relative overflow-hidden rounded-[32px] p-8 backdrop-blur-xl"
            style={{
              border: `1px solid ${COLORS.white10}`,
              background: COLORS.charcoal,
              boxShadow: `0 0 40px rgba(41,121,255,0.06), 0 0 80px rgba(124,58,237,0.04)`,
            }}
          >
            <div
              className="absolute right-0 top-0 h-40 w-40 rounded-full blur-3xl pointer-events-none"
              style={{ background: `rgba(124,58,237,0.12)` }}
            />

            <span
              className="text-xs uppercase tracking-[0.3em]"
              style={{ color: COLORS.blue }}
            >
              Solution
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <h3
                  className="mt-4 text-4xl font-bold"
                  style={{ color: COLORS.white }}
                >
                  {ITEMS[active].title}
                </h3>
                <p
                  className="mt-6 text-lg leading-relaxed"
                  style={{ color: COLORS.white70 }}
                >
                  {ITEMS[active].description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div
              className="mt-10 border-t pt-8"
              style={{ borderColor: COLORS.white08 }}
            >
              <div className="flex flex-wrap gap-3">
                {["Automation", "Efficiency", "AI Systems", "Smart Workflows"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-4 py-2 text-sm"
                    style={{
                      border: `1px solid ${COLORS.white10}`,
                      color: COLORS.white70,
                      background: COLORS.charcoalMid,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <motion.button
              className="mt-10 rounded-full px-6 py-3 text-sm font-semibold"
              style={{
                background: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`,
                color: COLORS.white,
                boxShadow: `0 0 20px rgba(41,121,255,0.20), 0 0 40px rgba(124,58,237,0.15)`,
              }}
              whileHover={{
                scale: 1.04,
                boxShadow: `0 0 30px rgba(41,121,255,0.30), 0 0 60px rgba(124,58,237,0.25)`,
              }}
              whileTap={{ scale: 0.97 }}
            >
              Learn More
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}