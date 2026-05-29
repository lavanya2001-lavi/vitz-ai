"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

export default function HeroSection() {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="relative overflow-hidden bg-background pt-36 pb-28 md:pt-44 md:pb-36 border-b border-border-default"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary/10 blur-[180px]" />

      <div className="pointer-events-none absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-accent-purple/10 blur-[140px]" />

      {/* Grid Pattern */}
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

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          variants={staggerContainer}
          className="flex flex-col items-center text-center"
        >
          {/* Badge */}
          <motion.div
            variants={fadeUpVariant}
            className="rounded-full border border-accent-primary/20 bg-accent-primary/10 px-5 py-2"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-primary">
              Business Growth Solutions
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUpVariant}
            className="mt-8 max-w-5xl font-heading text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.05em] leading-[1.05] text-text-primary"
          >
            Everything Your
            <br />
            Business Needs To
            <span className="block bg-gradient-to-r from-accent-primary via-accent-purple to-accent-primary bg-clip-text text-transparent">
              Launch & Scale
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUpVariant}
            className="mt-8 max-w-3xl text-lg md:text-xl leading-relaxed text-text-secondary"
          >
            From technology and AI automation to branding,
            marketing, and growth systems, Vitz.ai provides
            a complete ecosystem designed to help businesses
            launch, automate, scale, and grow.
          </motion.p>

          {/* Solution Pills */}
          <motion.div
            variants={fadeUpVariant}
            className="mt-12 flex flex-wrap justify-center gap-3"
          >
            {[
              "AI & Automation",
              "Website Development",
              "Web & App Development",
              "Branding",
              "Marketing",
              "Sales Infrastructure",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-text-primary backdrop-blur-xl"
              >
                {item}
              </span>
            ))}
          </motion.div>

          {/* Bottom Statement */}
          <motion.div
            variants={fadeUpVariant}
            className="mt-16"
          >
            <p className="text-sm uppercase tracking-[0.4em] text-text-secondary">
              Technology • AI • Marketing • Growth
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}