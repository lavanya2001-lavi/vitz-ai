"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";
import Image from "next/image";

export default function OurStorySection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden bg-background py-24 md:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary/5 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          variants={staggerContainer}
          className="grid items-center gap-12 lg:grid-cols-2"
        >
          {/* Image Side */}
          <motion.div
            variants={fadeUpVariant}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2070"
                alt="Business Strategy"
                width={900}
                height={700}
                className="h-[500px] w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

              {/* Floating Card */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-6 left-6 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl px-5 py-4"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-accent-primary">
                  Unified Ecosystem
                </p>

                <h4 className="mt-2 text-lg font-semibold text-white">
                  AI • Technology • Marketing • Growth
                </h4>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            variants={fadeUpVariant}
            className="max-w-2xl"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-primary">
              Our Story
            </span>

            <h2 className="mt-6 font-heading text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.1] text-text-primary">
              One Ecosystem.
              <br />
              Built For Growth.
            </h2>

            <p className="mt-8 text-lg leading-relaxed text-text-secondary">
              Modern businesses need more than isolated services.
              They need connected systems that work together.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-text-secondary">
              Vitz.ai unifies technology, AI, marketing, and growth
              into one ecosystem built to help ambitious businesses
              move faster and scale smarter.
            </p>

            {/* Pillars */}
            <div className="mt-10 flex flex-wrap gap-3">
              {[
                "AI",
                "Technology",
                "Marketing",
                "Growth",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-text-primary transition-colors hover:border-accent-primary/30 hover:bg-accent-primary/5"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}