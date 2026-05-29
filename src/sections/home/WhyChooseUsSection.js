"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

const REASONS = [
  {
    title: "One-Stop Ecosystem",
    description: "Eliminate the friction of managing multiple agencies. We handle development, AI integration, and marketing under one roof."
  },
  {
    title: "AI-Powered Systems",
    description: "We build proprietary neural layers into your business workflows, automating tasks that traditionally consume your bandwidth."
  },
  {
    title: "Marketing-Driven Growth",
    description: "Our technology is useless if it doesn't scale your revenue. Everything we build is architected to convert and capture market share."
  },
  {
    title: "Consultation-First",
    description: "We don't sell off-the-shelf templates. We audit your business, identify bottlenecks, and engineer bespoke digital solutions."
  },
  {
    title: "International Standards",
    description: "Compliance-ready infrastructure built to global security and performance standards. Ready to deploy across borders."
  },
  {
    title: "Sales & Support Infrastructure",
    description: "We deploy automated CRM pipelines and AI customer support agents so you never miss a high-intent lead."
  }
];

export default function WhyChooseUsSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="bg-[#09090B] py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        <motion.div variants={staggerContainer} className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="flex flex-col gap-4 max-w-xl">
            <motion.span variants={fadeUpVariant} className="font-sans text-xs font-semibold tracking-widest text-[#3B82F6] uppercase">
              The Vitz.ai Advantage
            </motion.span>
            <motion.h2 variants={fadeUpVariant} className="font-heading text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-white leading-[1.1]">
              Engineered for Dominance.
            </motion.h2>
          </div>
          <motion.p variants={fadeUpVariant} className="font-sans text-lg text-zinc-400 leading-relaxed max-w-sm">
            We operate as your elite external CTO and CMO, providing the infrastructure required to scale without the immense overhead.
          </motion.p>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {REASONS.map((reason, i) => (
            <motion.div variants={fadeUpVariant} key={i} className="flex flex-col gap-4">
              <div className="h-0.5 w-12 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] mb-2" />
              <h3 className="font-heading text-xl font-bold text-white tracking-tight">
                {reason.title}
              </h3>
              <p className="font-sans text-sm text-zinc-400 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
}
