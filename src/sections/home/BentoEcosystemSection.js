"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  fadeUpVariant,
  staggerContainer,
} from "@/lib/motion";

const NODES = [
  {
    id: "branding",
    label: "Branding",
    description:
      "Crafting memorable identities that position businesses for long-term growth.",
    x: "15%",
    y: "40%",
  },
  {
    id: "technology",
    label: "Technology",
    description:
      "Modern web platforms, software systems, and scalable digital infrastructure.",
    x: "85%",
    y: "40%",
  },
  {
    id: "automation",
    label: "Automation",
    description:
      "AI-powered workflows that eliminate repetitive tasks and improve efficiency.",
    x: "50%",
    y: "75%",
  },
  {
    id: "marketing",
    label: "Marketing",
    description:
      "Growth-focused strategies that generate visibility, leads, and revenue.",
    x: "50%",
    y: "92%",
  },
  {
    id: "growth",
    label: "Growth",
    description:
      "A unified system engineered to help ambitious businesses scale faster.",
    x: "50%",
    y: "10%",
  },
];

export default function EcosystemSection() {
  const [activeNode, setActiveNode] = useState(NODES[0]);

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden bg-[#030303] py-16 md:py-20"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]/10 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          className="mx-auto mb-24 max-w-3xl text-center"
        >
          <motion.span
            variants={fadeUpVariant}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8B5CF6]"
          >
            The Ecosystem
          </motion.span>

          <motion.h2
            variants={fadeUpVariant}
            className="mt-4 font-heading text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
          >
            Everything Connected.
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="mt-6 text-lg leading-relaxed text-zinc-400"
          >
            Branding, technology, automation, marketing and growth operating as
            one unified ecosystem.
          </motion.p>
        </motion.div>

        <div className="grid gap-20 lg:grid-cols-2 lg:items-center">
          {/* Ecosystem Network */}
          <motion.div
            variants={fadeUpVariant}
            className="relative mx-auto h-[550px] w-full max-w-[550px]"
          >
            {/* Orbit Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#3B82F6]/10"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8B5CF6]/10"
            />

            {/* SVG Connections */}
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 550 550"
            >
              {[
                [275, 275, 275, 70],
                [275, 275, 85, 220],
                [275, 275, 465, 220],
                [275, 275, 275, 410],
                [275, 410, 275, 505],
              ].map((line, index) => (
                <motion.line
                  key={index}
                  x1={line[0]}
                  y1={line[1]}
                  x2={line[2]}
                  y2={line[3]}
                  stroke="rgba(59,130,246,0.25)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{
                    duration: 1.4,
                    delay: index * 0.15,
                  }}
                />
              ))}
            </svg>

            {/* Center Hub */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px rgba(59,130,246,0.2)",
                  "0 0 60px rgba(59,130,246,0.4)",
                  "0 0 20px rgba(59,130,246,0.2)",
                ],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#3B82F6]/30 bg-[#09090B] text-center text-sm font-semibold text-white"
            >
              Vitz.ai
            </motion.div>

            {/* Nodes */}
            {NODES.map((node, index) => (
              <button
                key={node.id}
                onMouseEnter={() => setActiveNode(node)}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: node.x,
                  top: node.y,
                }}
              >
                <div className="group flex flex-col items-center gap-3">
                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      duration: 3 + index,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`h-5 w-5 rounded-full transition-all duration-300 ${
                      activeNode.id === node.id
                        ? "bg-[#8B5CF6] shadow-[0_0_25px_rgba(139,92,246,0.8)]"
                        : "bg-[#3B82F6] shadow-[0_0_20px_rgba(59,130,246,0.6)]"
                    }`}
                  />

                  <span
                    className={`text-sm transition-colors duration-300 ${
                      activeNode.id === node.id
                        ? "text-white"
                        : "text-zinc-400"
                    }`}
                  >
                    {node.label}
                  </span>
                </div>
              </button>
            ))}
          </motion.div>

          {/* Content Panel */}
          <motion.div
            variants={fadeUpVariant}
            className="rounded-[32px] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-sm"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -20,
                }}
                transition={{
                  duration: 0.35,
                }}
              >
                <span className="text-xs uppercase tracking-[0.3em] text-[#3B82F6]">
                  {activeNode.label}
                </span>

                <h3 className="mt-4 font-heading text-4xl font-bold text-white">
                  {activeNode.label}
                </h3>

                <p className="mt-6 text-lg leading-relaxed text-zinc-400">
                  {activeNode.description}
                </p>

                <div className="mt-10 h-px w-full bg-gradient-to-r from-[#3B82F6]/40 to-transparent" />

                <p className="mt-6 text-sm uppercase tracking-[0.3em] text-zinc-500">
                  Part of the Vitz.ai Growth Ecosystem
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}