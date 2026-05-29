"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";
import Image from "next/image";

const SHOWCASE = [
  {
    category: "Business Strategy",
    title: "Strategic Planning & Roadmapping",
    description: "Building scalable growth foundations with data-driven strategies.",
    metric: "250+",
    metricLabel: "Projects Delivered",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2070",
    featured: true,
  },
  {
    category: "Technology Infrastructure",
    title: "Enterprise-Grade Systems",
    description: "Modern systems engineered for performance, security, and scale.",
    metric: "99.99%",
    metricLabel: "Uptime SLA",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2070",
  },
  {
    category: "Automation Systems",
    title: "AI-Powered Workflows",
    description: "Intelligent automation reducing manual effort and operational overhead.",
    metric: "40h",
    metricLabel: "Saved Weekly",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070",
  },
  {
    category: "Growth Operations",
    title: "Conversion-Engineered Systems",
    description: "Connecting marketing, sales, and technology into one growth engine.",
    metric: "+312%",
    metricLabel: "Lead Growth",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2070",
  },
];

export default function MediaShowcaseSection() {
  const featured = SHOWCASE[0];
  const others = SHOWCASE.slice(1);

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="relative overflow-hidden border-t border-white/10 bg-[#09090B] py-16 md:py-20"
    >
      {/* Background Glows */}
      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-[180px]"
      />
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        className="pointer-events-none absolute right-1/4 bottom-1/2 h-[400px] w-[400px] max-w-[100vw] max-h-[100vw] rounded-full bg-[#3B82F6]/5 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <motion.span
            variants={fadeUpVariant}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8B5CF6]"
          >
            Inside The Ecosystem
          </motion.span>

          <motion.h2
            variants={fadeUpVariant}
            className="mt-4 font-heading text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
          >
            Global Execution.
            <br />
            Built For Scale.
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="mt-6 text-lg leading-relaxed text-zinc-400"
          >
            How we architect business transformation across strategy, technology, 
            automation, and growth operations.
          </motion.p>
        </motion.div>

        {/* Featured Magazine-Style Card */}
        <motion.div
          variants={fadeUpVariant}
          className="group relative mb-12 overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.02] backdrop-blur-sm"
        >
          {/* Hover Glow Effect */}
          <motion.div
            className="absolute -inset-px rounded-[40px] bg-gradient-to-br from-[#3B82F6]/20 via-transparent to-[#8B5CF6]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden">
            {/* Image Section */}
            <div className="relative h-[400px] lg:h-[500px] overflow-hidden">
              <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="relative h-full w-full"
              >
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </motion.div>
            </div>

            {/* Content Section */}
            <div className="relative flex flex-col justify-between p-10 lg:p-14 bg-gradient-to-br from-[#09090B] to-[#0f0f14]">
              {/* Top Content */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-4 py-2 text-xs font-semibold text-[#3B82F6] uppercase tracking-wider">
                    Featured
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                  className="space-y-3"
                >
                  <p className="text-sm font-semibold text-[#8B5CF6] uppercase tracking-[0.2em]">
                    {featured.category}
                  </p>
                  <h3 className="font-heading text-4xl font-bold text-white leading-tight">
                    {featured.title}
                  </h3>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  viewport={{ once: true }}
                  className="text-lg text-zinc-300 leading-relaxed max-w-md"
                >
                  {featured.description}
                </motion.p>
              </div>

              {/* Bottom Metric */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="mt-10 pt-10 border-t border-white/10 space-y-3"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-4xl font-bold text-[#3B82F6]"
                >
                  {featured.metric}
                </motion.div>
                <p className="text-sm text-zinc-400">{featured.metricLabel}</p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Premium Card Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {others.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUpVariant}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 hover:border-[#3B82F6]/40"
            >
              {/* Hover Gradient Overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#8B5CF6]/5" />

              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-gradient-to-b from-white/5 to-transparent">
                <motion.div
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-115"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </motion.div>

                {/* Floating Metric Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                  className="absolute top-4 right-4 backdrop-blur-md rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-4 py-2"
                >
                  <div className="text-sm font-bold text-[#3B82F6]">
                    {item.metric}
                  </div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 space-y-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <p className="text-xs font-semibold text-[#8B5CF6] uppercase tracking-wider">
                    {item.category}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-heading text-xl font-bold text-white">
                    {item.title}
                  </h3>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  viewport={{ once: true }}
                  className="text-sm text-zinc-300 leading-relaxed"
                >
                  {item.description}
                </motion.p>

                {/* Metric Label */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  viewport={{ once: true }}
                  className="pt-4 border-t border-white/10 group-hover:border-[#3B82F6]/30 transition-colors"
                >
                  <p className="text-xs text-zinc-500">{item.metricLabel}</p>
                </motion.div>
              </div>

              {/* Hover Border Glow */}
              <motion.div
                className="absolute inset-0 rounded-[32px] border border-transparent group-hover:border-[#3B82F6]/40 transition-colors duration-500 pointer-events-none"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}