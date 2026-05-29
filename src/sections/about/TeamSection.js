"use client";

import { motion } from "framer-motion";
import { TEAM_MEMBERS } from "@/data";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

export default function TeamSection() {
  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="bg-surface py-16 md:py-20 border-t border-border-default"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">

        <motion.div variants={staggerContainer} className="max-w-2xl flex flex-col gap-4 mb-16">
          <motion.span variants={fadeUpVariant} className="font-sans text-xs font-semibold tracking-widest text-accent-primary uppercase">
            Leadership
          </motion.span>
          <motion.h2 variants={fadeUpVariant} className="font-heading text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-text-primary leading-[1.1]">
            Meet the AI Pioneers
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="font-sans text-base text-text-secondary leading-7">
            A cohesive squad of world-class scientists and engineers leading the standard of model reliability and verifiable intelligence.
          </motion.p>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div variants={fadeUpVariant} key={index} className="group flex flex-col gap-6 p-8 rounded-3xl border border-border-default bg-card transition-all duration-300 hover:border-accent-primary/20 hover:shadow-premium-card">
              {/* Avatar placeholder */}
              <div className="aspect-square w-16 rounded-2xl bg-surface border border-border-default flex items-center justify-center overflow-hidden">
                <span className="font-mono text-xl font-bold text-border-default select-none group-hover:text-accent-primary/40 transition-colors">
                  {member.name.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-text-primary">
                  {member.name}
                </h3>
                <p className="font-sans text-sm font-semibold text-accent-primary mt-1">
                  {member.role}
                </p>
                <p className="font-sans mt-3 text-sm text-text-secondary leading-6">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
}
