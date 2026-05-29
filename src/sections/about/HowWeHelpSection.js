"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Globe,
  TrendingUp,
  Sparkles,
} from "lucide-react";

import { fadeUpVariant, staggerContainer } from "@/lib/motion";

const PILLARS = [
  {
    icon: Cpu,
    title: "Technology",
    description:
      "Modern websites, applications, platforms, and infrastructure built to support long-term business growth.",
  },
  {
    icon: Sparkles,
    title: "AI & Automation",
    description:
      "Intelligent systems that automate workflows, improve efficiency, and create smarter customer experiences.",
  },
  {
    icon: Globe,
    title: "Marketing",
    description:
      "Brand positioning, digital marketing, and customer acquisition strategies designed for measurable impact.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    description:
      "Scalable systems and growth-focused strategies that help businesses move faster and perform better.",
  },
];

export default function HowWeHelpSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden bg-background py-16 md:py-20"
    >
      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary/5 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <motion.span
            variants={fadeUpVariant}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-primary"
          >
            How We Help Businesses
          </motion.span>

          <motion.h2
            variants={fadeUpVariant}
            className="mt-5 font-heading text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-text-primary"
          >
            Four Pillars.
            <br />
            One Growth Ecosystem.
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="mt-6 text-lg leading-relaxed text-text-secondary"
          >
            We bring together technology, AI, marketing, and growth
            into one connected ecosystem designed to help ambitious
            businesses launch, automate, scale, and grow.
          </motion.p>
        </motion.div>

        {/* Center Layout */}
        <motion.div
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-2"
        >
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={pillar.title}
                variants={fadeUpVariant}
                whileHover={{
                  y: -6,
                }}
                className="group rounded-[30px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-300 hover:border-accent-primary/30"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-primary/10">
                    <Icon className="h-7 w-7 text-accent-primary" />
                  </div>

                  <h3 className="text-2xl font-semibold text-text-primary">
                    {pillar.title}
                  </h3>
                </div>

                <p className="mt-6 leading-relaxed text-text-secondary">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Statement */}
        <motion.div
          variants={fadeUpVariant}
          className="mt-16 text-center"
        >
          <p className="text-lg text-text-secondary">
            Everything works together — creating a seamless business
            growth ecosystem instead of disconnected services.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}