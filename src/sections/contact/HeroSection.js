"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

const CONTACT_OPTIONS = [
  "Book Consultation",
  "WhatsApp",
  "Email Support",
  "Phone Call",
];

export default function HeroSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden pt-36 pb-28 md:pt-52 md:pb-40 border-b border-white/[0.06]"
      style={{ background: "#080808" }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
      `}</style>

      {/* Primary centre glow — indigo */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[600px] w-[600px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 rounded-full blur-[180px]"
        style={{ background: "rgba(99,102,241,0.12)" }}
      />

      {/* Secondary offset glow — violet */}
      <div
        className="pointer-events-none absolute -top-32 right-1/4 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] rounded-full blur-[150px]"
        style={{ background: "rgba(139,92,246,0.07)" }}
      />

      {/* Bottom purple bleed */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[700px] max-w-[100vw] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: "rgba(168,85,247,0.06)" }}
      />

      {/* Radial gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.09) 0%, transparent 65%)",
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Noise texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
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
            fontFamily: "'DM Mono', monospace",
            color: "#8b5cf6",
            background: "rgba(139,92,246,0.1)",
            border: "1px solid rgba(139,92,246,0.22)",
          }}
        >
          Contact
        </motion.span>

        {/* Heading */}
        <motion.h1
          variants={fadeUpVariant}
          className="mt-8 max-w-5xl font-bold tracking-[-0.04em] leading-[1.05]"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(2.2rem, 5.5vw, 4rem)",
            color: "#f8fafc",
            letterSpacing: "-0.03em",
          }}
        >
          Let's Build Your Next
          <span
            className="block bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)",
            }}
          >
            Growth Chapter
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={fadeUpVariant}
          className="mt-8 max-w-3xl text-lg md:text-xl leading-relaxed"
          style={{
            color: "rgba(255,255,255,0.42)",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Whether you're launching a new business, scaling operations,
          implementing automation, or strengthening your digital presence, our
          team is ready to help you create a strategy for sustainable growth.
        </motion.p>

        {/* Contact Options */}
        <motion.div
          variants={fadeUpVariant}
          className="mt-14 flex flex-wrap justify-center gap-4 max-w-5xl"
        >
          {CONTACT_OPTIONS.map((option) => (
            <motion.div
              key={option}
              whileHover={{ y: -4, scale: 1.03 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-full backdrop-blur-xl px-5 py-3 cursor-pointer"
              style={{
                background: "rgba(99,102,241,0.06)",
                border: "1px solid rgba(99,102,241,0.2)",
              }}
            >
              <span
                className="text-sm font-medium"
                style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'DM Sans', sans-serif" }}
              >
                {option}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom statement */}
        <motion.div variants={fadeUpVariant} className="mt-20 max-w-4xl">
          <p
            className="text-sm uppercase tracking-[0.4em]"
            style={{
              color: "rgba(255,255,255,0.2)",
              fontFamily: "'DM Mono', monospace",
            }}
          >
            Consultation • Strategy • Growth • Success
          </p>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}