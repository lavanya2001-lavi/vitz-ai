"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";
import { SOLUTIONS } from "@/data";

export default function SolutionsSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="bg-[#09090B] py-16 md:py-20 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        <motion.div variants={staggerContainer} className="flex flex-col gap-4 mb-20 max-w-2xl">
          <motion.span variants={fadeUpVariant} className="font-sans text-xs font-semibold tracking-widest text-[#8B5CF6] uppercase">
            Our Solutions
          </motion.span>
          <motion.h2 variants={fadeUpVariant} className="font-heading text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-white leading-[1.1]">
            Comprehensive Ecosystem Engineering.
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="font-sans text-lg text-zinc-400 leading-relaxed mt-2">
            Every layer of your business, architected for scale. Through strategic consultation and integrated development, we engineer end-to-end solutions that turn ambition into market dominance.
          </motion.p>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS.map((sol, i) => (
            <motion.div 
              variants={fadeUpVariant} 
              key={sol.id} 
              className={`group relative flex flex-col p-8 rounded-3xl border border-white/10 bg-zinc-900/50 backdrop-blur-xl transition-all duration-300 hover:bg-zinc-800/80 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 ${i === 3 || i === 4 ? 'lg:col-span-1' : ''} ${i === 4 ? 'lg:col-start-2 lg:col-span-2' : ''}`}
            >
              <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-[#3B82F6]/10 group-hover:border-[#3B82F6]/30 transition-colors">
                <span className="font-mono text-xl text-zinc-300 group-hover:text-[#3B82F6]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-white tracking-tight mb-3">
                {sol.title}
              </h3>
              <p className="font-sans text-sm text-zinc-400 leading-relaxed mb-8 flex-grow">
                {sol.summary}
              </p>
              <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="font-sans text-xs font-semibold text-zinc-500 uppercase tracking-widest group-hover:text-white transition-colors">
                  {sol.category}
                </span>
                <span className="text-zinc-600 group-hover:text-white transition-colors">→</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
}
