"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

const PILLARS = [
  {
    id: "launch",
    title: "Launch",
    description:
      "Build a powerful digital foundation through branding, websites, business infrastructure, and technology designed for long-term success.",
  },
  {
    id: "scale",
    title: "Scale",
    description:
      "Expand your visibility, lead generation, customer acquisition, and market presence through strategic growth systems.",
  },
  {
    id: "automate",
    title: "Automate",
    description:
      "Implement AI-powered workflows and automation systems that reduce operational complexity and improve efficiency.",
  },
  {
    id: "grow",
    title: "Grow",
    description:
      "Bring branding, technology, marketing, and automation together into a single ecosystem engineered for sustainable growth.",
  },
];

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev === PILLARS.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden border-t border-white/10 bg-[#09090B] py-16 md:py-20"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]/10 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          className="mb-20 text-center"
        >
          <motion.span
            variants={fadeUpVariant}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-[#3B82F6]"
          >
            About Vitz.ai
          </motion.span>

          <motion.h2
            variants={fadeUpVariant}
            className="mt-4 font-heading text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
          >
            We Don't Build Projects.
            <br />
            We Build Businesses.
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400"
          >
            Vitz.ai combines branding, technology, automation, and growth into
            a unified ecosystem. Through strategic consultation and integrated advisory, we help ambitious businesses scale beyond limitations.
          </motion.p>
        </motion.div>

        {/* Split Layout */}
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left Side */}
          <motion.div
            variants={staggerContainer}
            className="space-y-8"
          >
            {PILLARS.map((pillar, index) => (
              <button
                key={pillar.id}
                onMouseEnter={() => setActiveIndex(index)}
                className="group block w-full text-left"
              >
                <div className="flex items-center gap-6">
                  <span
                    className={`text-sm font-medium transition-colors duration-300 ${
                      activeIndex === index
                        ? "text-[#3B82F6]"
                        : "text-zinc-600"
                    }`}
                  >
                    0{index + 1}
                  </span>

                  <h3
                    className={`font-heading text-3xl md:text-5xl font-bold transition-all duration-500 ${
                      activeIndex === index
                        ? "text-white"
                        : "text-zinc-700"
                    }`}
                  >
                    {pillar.title}
                  </h3>
                </div>

                <div
                  className={`mt-4 h-px transition-all duration-500 ${
                    activeIndex === index
                      ? "w-full bg-gradient-to-r from-[#3B82F6]/50 to-transparent"
                      : "w-0"
                  }`}
                />
              </button>
            ))}
          </motion.div>

          {/* Right Side */}
          <div className="relative min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={PILLARS[activeIndex].id}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -30,
                }}
                transition={{
                  duration: 0.5,
                }}
                className="absolute inset-0"
              >
                <span className="text-xs uppercase tracking-[0.3em] text-[#8B5CF6]">
                  Business Ecosystem
                </span>

                <h3 className="mt-6 font-heading text-5xl md:text-6xl font-bold text-white">
                  {PILLARS[activeIndex].title}
                </h3>

                <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-400">
                  {PILLARS[activeIndex].description}
                </p>

                <div className="mt-12 flex gap-3">
                  {PILLARS.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1 rounded-full transition-all duration-500 ${
                        activeIndex === index
                          ? "w-16 bg-[#3B82F6]"
                          : "w-6 bg-zinc-800"
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-12 border-t border-white/10 pt-8">
                  <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
                    AI • Technology • Marketing • Growth
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  );
}