"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

const COLORS = {
  black: "#0A0A0A",
  charcoal: "#1A1A1A",
  white: "#FFFFFF",
  blue: "#2979FF",
  blue10: "rgba(41,121,255,0.10)",
  blue20: "rgba(41,121,255,0.20)",
  blue30: "rgba(41,121,255,0.30)",
  violet: "#7C3AED",
  violet08: "rgba(124,58,237,0.08)",
  violet10: "rgba(124,58,237,0.10)",
  white90: "rgba(255,255,255,0.90)",
  white70: "rgba(255,255,255,0.70)",
  white50: "rgba(255,255,255,0.50)",
  white30: "rgba(255,255,255,0.30)",
  white15: "rgba(255,255,255,0.15)",
  white10: "rgba(255,255,255,0.10)",
  white08: "rgba(255,255,255,0.08)",
};

const INDUSTRIES = [
  "Healthcare",
  "Startups",
  "SMEs",
  "Real Estate",
  "Education",
  "Retail",
  "International",
];

export default function HeroSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden pt-36 pb-28 md:pt-52 md:pb-40"
      style={{
        background: COLORS.black,
        borderBottom: `1px solid ${COLORS.white08}`,
      }}
    >
      {/* Top center blue glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[600px] w-[600px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 rounded-full blur-[180px]"
        style={{ background: COLORS.blue10 }}
      />

      {/* Top right violet glow */}
      <div
        className="pointer-events-none absolute -top-32 right-1/4 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] rounded-full blur-[150px]"
        style={{ background: COLORS.violet10 }}
      />

      {/* Radial center glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(41,121,255,0.06), transparent 60%)",
        }}
      />

      <motion.div
        variants={staggerContainer}
        className="relative mx-auto max-w-7xl px-6 md:px-8 flex flex-col items-center text-center"
      >
        {/* Badge */}
        <motion.span
          variants={fadeUpVariant}
          className="rounded-full px-4 py-2 text-xs font-semibold tracking-[0.3em] uppercase"
          style={{
            border: `1px solid ${COLORS.blue30}`,
            background: COLORS.blue10,
            color: COLORS.blue,
          }}
        >
          Industries We Serve
        </motion.span>

        {/* Heading */}
        <motion.h1
          variants={fadeUpVariant}
          className="mt-8 max-w-5xl text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.05]"
          style={{ color: COLORS.white }}
        >
          Tailored Growth Solutions
          <br />
          For Every
          <span
            className="block bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.violet})`,
            }}
          >
            Industry
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={fadeUpVariant}
          className="mt-8 max-w-3xl text-lg md:text-xl leading-relaxed"
          style={{ color: COLORS.white50 }}
        >
          Every industry faces unique challenges. Vitz.ai combines technology,
          AI automation, branding, marketing, and business infrastructure to
          build growth ecosystems designed around your industry's specific needs.
        </motion.p>

        {/* Industries Pills */}
        <motion.div
          variants={fadeUpVariant}
          className="mt-14 flex flex-wrap justify-center gap-4 max-w-5xl"
        >
          {INDUSTRIES.map((industry) => (
            <motion.div
              key={industry}
              whileHover={{ y: -4, scale: 1.03 }}
              className="rounded-full backdrop-blur-xl px-5 py-3 cursor-default"
              style={{
                border: `1px solid ${COLORS.blue20}`,
                background: COLORS.blue10,
              }}
            >
              <span
                className="text-sm font-medium"
                style={{ color: COLORS.white90 }}
              >
                {industry}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Statement */}
        <motion.div variants={fadeUpVariant} className="mt-20 max-w-4xl">
          <p
            className="text-sm uppercase tracking-[0.4em]"
            style={{ color: COLORS.white30 }}
          >
            Healthcare • Startups • SMEs • Real Estate • Education • Retail • International
          </p>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}