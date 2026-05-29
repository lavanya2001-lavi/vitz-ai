"use client";

import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

export default function VisionMissionSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden bg-background py-16 md:py-20"
    >
      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-purple/5 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          variants={staggerContainer}
          className="grid gap-8 lg:grid-cols-2"
        >
          {/* Vision */}
          <motion.div
            variants={fadeUpVariant}
            whileHover={{ y: -5 }}
            className="group rounded-[32px] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-xl transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-primary/10">
                <Eye className="h-7 w-7 text-accent-primary" />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-primary">
                  Vision
                </span>
              </div>
            </div>

            <h3 className="mt-8 font-heading text-2xl md:text-3xl font-bold leading-[1.1] text-text-primary">
              Powering the next generation of digital-first businesses.
            </h3>

            <p className="mt-6 text-base leading-relaxed text-text-secondary">
              Our vision is to create a future where businesses can
              access technology, AI, marketing, and growth support
              through one connected ecosystem.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            variants={fadeUpVariant}
            whileHover={{ y: -5 }}
            className="group rounded-[32px] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-xl transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-purple/10">
                <Target className="h-7 w-7 text-accent-purple" />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-purple">
                  Mission
                </span>
              </div>
            </div>

            <h3 className="mt-8 font-heading text-2xl md:text-3xl font-bold leading-[1.1] text-text-primary">
              Helping businesses launch, automate, scale, and grow.
            </h3>

            <p className="mt-6 text-base leading-relaxed text-text-secondary">
              We combine technology, artificial intelligence,
              marketing, and growth strategies into one ecosystem
              designed to create measurable business outcomes.
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom Statement */}
        <motion.div
          variants={fadeUpVariant}
          className="mt-16 text-center"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-text-secondary">
            Technology • AI • Marketing • Growth
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}