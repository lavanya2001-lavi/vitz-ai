"use client";

import { motion } from "framer-motion";
import { Rocket, Hammer, Bot, TrendingUp, Trophy } from "lucide-react";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

const JOURNEY = [
  {
    icon: Rocket,
    title: "Launch",
    description:
      "Transform ideas into digital products, brands, and business foundations.",
  },
  {
    icon: Hammer,
    title: "Build",
    description:
      "Develop scalable technology, systems, and infrastructure.",
  },
  {
    icon: Bot,
    title: "Automate",
    description:
      "Eliminate manual processes through AI and workflow automation.",
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description:
      "Expand reach, improve performance, and accelerate growth.",
  },
  {
    icon: Trophy,
    title: "Grow",
    description:
      "Create sustainable long-term business success and market leadership.",
  },
];

export default function GrowthMindsetSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative bg-background py-24 md:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <motion.span
            variants={fadeUpVariant}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-primary"
          >
            Growth Mindset
          </motion.span>

          <motion.h2
            variants={fadeUpVariant}
            className="mt-5 font-heading text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-text-primary"
          >
            Built Around Business Growth.
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="mt-6 text-lg text-text-secondary leading-relaxed"
          >
            Every solution we create is designed to move businesses
            through a clear journey from launch to long-term growth.
          </motion.p>
        </motion.div>

        {/* Journey */}
        <div className="relative">
          {/* Desktop line */}
          <div className="absolute top-8 left-0 right-0 hidden lg:block h-px bg-white/10" />

          <motion.div
            variants={staggerContainer}
            className="grid gap-10 lg:grid-cols-5"
          >
            {JOURNEY.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  variants={fadeUpVariant}
                  whileHover={{ y: -6 }}
                  className="relative text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl">
                    <Icon className="h-8 w-8 text-accent-primary" />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-text-primary">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}