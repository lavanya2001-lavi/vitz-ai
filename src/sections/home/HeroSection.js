"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui";
import { fadeUpVariant, staggerContainer, ambientPulseVariant } from "@/lib/motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#030303] pt-36 pb-20 md:pt-48 md:pb-32 min-h-[90vh] flex items-center border-b border-[#1F1F23]">
      {/* Subtle Background Glows */}
      <motion.div
        variants={ambientPulseVariant}
        animate="animate"
        className="pointer-events-none absolute top-0 left-1/4 h-[800px] w-[800px] max-w-[100vw] max-h-[100vw] rounded-full bg-[#3B82F6]/5 blur-[160px]"
      />
      <motion.div
        variants={ambientPulseVariant}
        animate="animate"
        style={{ animationDelay: "-4s" }}
        className="pointer-events-none absolute top-40 right-1/4 h-[600px] w-[600px] max-w-[100vw] max-h-[100vw] rounded-full bg-[#8B5CF6]/5 blur-[140px]"
      />

      {/* Subtle Orbit Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] max-w-[100vw] max-h-[100vw] rounded-full border border-[#3B82F6]/4"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[900px] w-[900px] max-w-[100vw] max-h-[100vw] rounded-full border border-[#8B5CF6]/3"
      />

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="pointer-events-none absolute h-0.5 w-0.5 rounded-full bg-[#3B82F6]"
          animate={{
            opacity: [0.1, 0.5, 0.1],
            y: [0, -60, 0],
            x: [0, Math.cos(i) * 30, 0],
          }}
          transition={{
            duration: 10 + i * 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: `${12 + i * 11}%`,
            top: `${20 + i * 6}%`,
          }}
        />
      ))}

      {/* Animated Glow Orbs */}
      <motion.div
        className="pointer-events-none absolute top-1/3 left-1/3 h-32 w-32 rounded-full bg-[#3B82F6]/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-40 w-40 rounded-full bg-[#8B5CF6]/8 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start text-left gap-8 z-10"
          >
            {/* Intro Badge */}
            <motion.div 
              variants={fadeUpVariant} 
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs backdrop-blur-md hover:border-[#3B82F6]/40 transition-colors"
            >
              <span className="flex h-2 w-2 rounded-full bg-[#3B82F6] animate-pulse" />
              <span className="font-sans font-medium tracking-widest text-zinc-300 uppercase">
                AI • Technology • Marketing • Growth
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={fadeUpVariant} className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.04em] text-white leading-[1.05]">
              Building Digital-First <br />
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">Businesses For The Future.</span>
            </motion.h1>

            {/* Sub-copy */}
            <motion.p variants={fadeUpVariant} className="font-sans text-base md:text-lg text-zinc-400 leading-relaxed max-w-xl">
              Vitz.ai combines technology, artificial intelligence, marketing, and business growth strategies into one ecosystem designed to help ambitious businesses launch, automate, scale, and grow.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              variants={fadeUpVariant} 
              className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
                  Book Consultation
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button href="/solutions" variant="outline" size="lg" className="w-full sm:w-auto bg-[#09090B] border-[#1F1F23] hover:border-[#3B82F6] text-zinc-300">
                  Explore Services
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Floating Abstract Bento UI */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="hidden lg:grid grid-cols-2 grid-rows-2 gap-4 relative z-10 perspective-[1000px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 to-[#8B5CF6]/10 blur-[80px] -z-10" />
            
            {/* Tile 1: Marketing & Growth */}
            <motion.div 
              className="col-span-2 row-span-1 bg-[#09090B]/80 backdrop-blur-xl border border-[#1F1F23] rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.4)] flex flex-col justify-between h-48 overflow-hidden group hover:border-[#3B82F6]/40 transition-colors"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-between items-center">
                <span className="font-sans text-xs font-medium text-zinc-400">Growth Analytics</span>
                <motion.span 
                  className="h-2 w-2 rounded-full bg-emerald-400"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div className="flex items-end justify-between gap-2 h-20">
                {[30, 60, 45, 75, 50, 85, 70, 95].map((height, i) => (
                  <motion.div 
                    key={i} 
                    className="w-full bg-gradient-to-t from-[#3B82F6] to-[#8B5CF6] rounded-t-sm group-hover:shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all cursor-pointer"
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.6, delay: i * 0.05 }}
                    style={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1, scaleY: 1.1 }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Tile 2: Business Scaling */}
            <motion.div 
              className="col-span-1 row-span-1 bg-[#09090B]/80 backdrop-blur-xl border border-[#1F1F23] rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.4)] h-48 flex flex-col gap-4 group hover:border-[#3B82F6]/40 transition-colors"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="h-10 w-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8L5.343 18.657" /></svg>
              </motion.div>
              <div>
                <motion.div 
                  className="font-heading font-semibold text-white text-2xl"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  10x
                </motion.div>
                <div className="text-xs text-zinc-500">Business Growth Multiplier</div>
              </div>
            </motion.div>

            {/* Tile 3: AI & Automation */}
            <motion.div 
              className="col-span-1 row-span-1 bg-gradient-to-br from-[#1F1F23] to-[#09090B] border border-[#27272A] rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.4)] h-48 flex flex-col justify-center overflow-hidden relative group hover:border-[#8B5CF6]/40 transition-colors"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className="absolute inset-0 opacity-0 group-hover:opacity-20"
                animate={{ opacity: [0, 0.15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#8B5CF6] to-transparent" />
              </motion.div>
              <div className="absolute inset-0 opacity-10 font-mono text-[10px] text-zinc-400 p-4 leading-tight">
                <div>AI.automate({"{"})</div>
                <div>  strategy: launch</div>
                <div>  + scale + grow</div>
                <div>{"}"})</div>
              </div>
              <div className="relative z-10 font-heading font-semibold text-white">
                <motion.div 
                  animate={{ 
                    opacity: [0.6, 1, 0.6],
                    y: [0, -3, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  AI-Powered
                  <br />
                  Ecosystem
                </motion.div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
