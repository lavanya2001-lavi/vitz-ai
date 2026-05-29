"use client";

import { motion } from "framer-motion";
import { INDUSTRIES } from "@/data";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

export default function ListSection() {
  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="bg-surface py-16 md:py-20 border-t border-border-default"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {INDUSTRIES.map((ind) => (
            <motion.div
              variants={fadeUpVariant}
              key={ind.id}
              id={ind.id}
              className="group flex flex-col p-8 rounded-3xl border border-border-default bg-card transition-all duration-300 hover:border-accent-primary/30 hover:shadow-premium-card"
            >
              <h3 className="font-heading text-xl font-bold text-text-primary tracking-tight">
                {ind.name}
              </h3>
              <p className="mt-4 font-sans text-sm text-text-secondary leading-7 flex-grow">
                {ind.description}
              </p>
              <div className="mt-8 pt-6 border-t border-border-default flex flex-col gap-1.5">
                <span className="font-sans text-xs font-semibold text-text-secondary uppercase tracking-widest">
                  Typical ROI
                </span>
                <span className="font-heading text-sm font-bold text-accent-primary">
                  30%+ Efficiency Gain
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
