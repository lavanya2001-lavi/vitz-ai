"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

const PILLARS = [
  "AI",
  "Technology",
  "Marketing",
  "Growth",
];

export default function HeroSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden bg-background pt-36 pb-28 md:pt-52 md:pb-40 border-b border-border-default"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-[600px] w-[600px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 rounded-full bg-accent-primary/10 blur-[180px]" />

      <div className="pointer-events-none absolute -top-32 right-1/4 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] rounded-full bg-accent-purple/10 blur-[150px]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_60%)]" />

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

      <motion.div
        variants={staggerContainer}
        className="relative mx-auto max-w-7xl px-6 md:px-8 flex flex-col items-center text-center"
      >
        {/* Badge */}
        <motion.span
          variants={fadeUpVariant}
          className="rounded-full border border-accent-primary/20 bg-accent-primary/10 px-4 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-accent-primary"
        >
          About Vitz.ai
        </motion.span>

        {/* Heading */}
        <motion.h1
          variants={fadeUpVariant}
          className="mt-8 max-w-4xl font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.05]"
        >
          Building The Future Of{" "}
          <span className="bg-gradient-to-r from-accent-primary via-accent-purple to-emerald-400 bg-clip-text text-transparent">
            Digital-First Businesses
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={fadeUpVariant}
          className="mt-8 max-w-3xl text-lg md:text-xl leading-relaxed text-text-secondary"
        >
          Vitz.ai combines technology, artificial intelligence,
          marketing, and growth strategies into one ecosystem
          designed to help ambitious businesses launch,
          automate, scale, and grow.
        </motion.p>

        {/* Ecosystem Pills */}
        <motion.div
          variants={fadeUpVariant}
          className="mt-14 flex flex-wrap justify-center gap-4"
        >
          {PILLARS.map((pillar) => (
            <motion.div
              key={pillar}
              whileHover={{
                y: -4,
                scale: 1.03,
              }}
              className="rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl px-5 py-3"
            >
              <span className="text-sm font-medium text-text-primary">
                {pillar}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Statement */}
        <motion.div
          variants={fadeUpVariant}
          className="mt-20 max-w-4xl"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-text-muted">
            One Ecosystem • One Partner • Infinite Possibilities
          </p>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}