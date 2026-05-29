"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";
import {
  Globe,
  Palette,
  Workflow,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const CASE_STUDIES = [
  {
    icon: Globe,
    category: "Website Development",
    result: "+250%",
    label: "User Engagement",
    description: "Modern website architecture designed for growth and conversion.",
  },
  {
    icon: Palette,
    category: "Branding",
    result: "5x",
    label: "Brand Visibility",
    description: "Identity systems and positioning built for long-term recognition.",
  },
  {
    icon: Workflow,
    category: "Automation",
    result: "40h",
    label: "Saved Weekly",
    description: "AI-powered workflows eliminating repetitive manual operations.",
  },
  {
    icon: TrendingUp,
    category: "Growth Marketing",
    result: "+180%",
    label: "Conversion Rate",
    description: "Lead generation systems engineered for measurable growth.",
  },
];

// Animated Growth Graph Component
function GrowthGraph() {
  const dataPoints = [20, 35, 30, 55, 45, 70, 60, 85, 75, 95, 88, 100];

  return (
    <div className="flex items-end justify-between gap-1.5 h-32">
      {dataPoints.map((height, i) => (
        <motion.div
          key={i}
          initial={{ height: 0, opacity: 0 }}
          whileInView={{ height: `${height}%`, opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: i * 0.05,
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          className="flex-1 bg-gradient-to-t from-[#3B82F6] to-[#8B5CF6] rounded-t-sm opacity-70 hover:opacity-100 transition-opacity"
        />
      ))}
    </div>
  );
}

export default function PortfolioSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="relative overflow-hidden bg-[#09090B] py-16 md:py-20"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 rounded-full bg-[#3B82F6]/10 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          className="mb-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <motion.span
              variants={fadeUpVariant}
              className="text-xs font-semibold uppercase tracking-[0.3em] text-[#3B82F6]"
            >
              Case Studies
            </motion.span>

            <motion.h2
              variants={fadeUpVariant}
              className="mt-4 font-heading text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
            >
              Results That Scale.
            </motion.h2>

            <motion.p
              variants={fadeUpVariant}
              className="mt-6 text-lg leading-relaxed text-zinc-400"
            >
              From websites and branding to automation and growth systems, we 
              build measurable business outcomes.
            </motion.p>
          </div>

          <motion.a
            variants={fadeUpVariant}
            href="/portfolio"
            className="font-medium text-white transition-colors hover:text-[#3B82F6] flex items-center gap-2 whitespace-nowrap"
          >
            View All Projects <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {/* Featured Case Study */}
        <motion.div
          variants={fadeUpVariant}
          className="mb-12 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#09090B] to-[#0f0f14] p-10 lg:p-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Case Info */}
            <div className="space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-4 py-1.5 text-xs font-medium text-[#3B82F6] mb-4">
                  Healthcare Industry
                </div>
                <h3 className="font-heading text-4xl font-bold text-white">
                  Digital Transformation
                </h3>
                <p className="mt-3 text-lg text-zinc-400">
                  Modern patient engagement platform
                </p>
              </div>

              {/* Before/After Comparison */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3 p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">Before</p>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">✕</span>
                      <span>Outdated website</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">✕</span>
                      <span>Manual bookings</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">✕</span>
                      <span>No lead funnel</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                  <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">After</p>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">✓</span>
                      <span>Modern platform</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">✓</span>
                      <span>CRM integrated</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">✓</span>
                      <span>Lead automation</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Services */}
              <div className="flex flex-wrap gap-2">
                {["Website Development", "Marketing", "CRM Integration"].map((service) => (
                  <span
                    key={service}
                    className="text-xs font-medium text-[#8B5CF6] bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 rounded-full px-3 py-1"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Metrics & Graph */}
            <div className="space-y-8">
              {/* Main Metric */}
              <div className="p-8 rounded-2xl border border-[#3B82F6]/20 bg-[#3B82F6]/5">
                <p className="text-xs font-semibold text-[#8B5CF6] uppercase tracking-wide mb-2">
                  Lead Growth
                </p>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-5xl font-bold text-white"
                >
                  +312%
                </motion.div>
                <p className="mt-2 text-sm text-zinc-400">Qualified leads per month</p>
              </div>

              {/* Growth Graph */}
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-4">
                  Growth Trajectory
                </p>
                <GrowthGraph />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Case Study Cards Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {CASE_STUDIES.map((study, index) => {
            const Icon = study.icon;
            return (
              <motion.div
                key={index}
                variants={fadeUpVariant}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0f0f14] to-[#09090B] p-6 transition-all duration-300 hover:border-[#3B82F6]/40"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#8B5CF6]/5" />
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-4">
                  {/* Icon */}
                  <div className="h-12 w-12 rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/10 flex items-center justify-center group-hover:border-[#3B82F6]/60 group-hover:bg-[#3B82F6]/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-[#3B82F6]" />
                  </div>

                  {/* Category */}
                  <p className="text-xs font-semibold text-[#8B5CF6] uppercase tracking-wide">
                    {study.category}
                  </p>

                  {/* Result */}
                  <div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      viewport={{ once: true }}
                      className="text-3xl font-bold text-[#3B82F6]"
                    >
                      {study.result}
                    </motion.div>
                    <p className="text-xs text-zinc-400 mt-1">{study.label}</p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {study.description}
                  </p>

                  {/* Read More */}
                  <div className="pt-4 border-t border-white/10 group-hover:border-[#3B82F6]/30 transition-colors">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 group-hover:text-white transition-colors"
                    >
                      View Case Study <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}