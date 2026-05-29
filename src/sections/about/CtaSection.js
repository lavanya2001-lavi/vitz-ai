"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

export default function CTASection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden py-16 md:py-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary/10 blur-[180px]" />

      <div className="relative mx-auto max-w-5xl px-6 md:px-8">
        <motion.div
          variants={staggerContainer}
          className="rounded-[40px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-10 md:p-16 text-center"
        >
          <motion.span
            variants={fadeUpVariant}
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent-primary"
          >
            Let’s Build Together
          </motion.span>

          <motion.h2
            variants={fadeUpVariant}
            className="mt-6 font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.04em] text-text-primary"
          >
            Ready to Build
            <br />
            Something Bigger?
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="mt-6 max-w-2xl mx-auto text-base leading-relaxed text-text-secondary"
          >
            From technology and AI to marketing and growth,
            Vitz.ai provides the ecosystem modern businesses
            need to launch, automate, scale, and grow.
          </motion.p>

          <motion.div
            variants={fadeUpVariant}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            {["Technology", "AI", "Marketing", "Growth"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-text-primary"
              >
                {item}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            className="mt-10"
          >
            <button className="group inline-flex items-center gap-3 rounded-full bg-accent-primary px-8 py-4 text-sm font-semibold text-white transition-all hover:scale-105">
              Book Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}