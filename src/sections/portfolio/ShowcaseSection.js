"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Zap, Globe, Layers, TrendingUp } from "lucide-react";

const projects = [
  {
    id: "01",
    name: "Wellness Vitality Australia",
    industry: "Healthcare",
    overview:
      "Premium healthcare platform focused on wellness, IV infusions, and preventative health services.",
    services: ["Website Development", "Booking System", "CRM Integration", "Automation"],
    outcome:
      "Created a premium digital healthcare ecosystem with streamlined appointment workflows and improved user experience.",
    accent: "#6366f1",
    glowColor: "rgba(99, 102, 241, 0.15)",
    icon: Globe,
    imageLayout: "left",
    gradient: "from-indigo-950/80 via-slate-900/60 to-transparent",
    imageBg: "linear-gradient(135deg, #0f0f1a 0%, #1a1040 40%, #0d1520 100%)",
    imageAccent: "#6366f1",
  },
  {
    id: "02",
    name: "Healthcare CRM Platform",
    industry: "Healthcare",
    overview:
      "Custom CRM and automation ecosystem designed for patient engagement and operational efficiency.",
    services: ["CRM Development", "Dashboard Systems", "Workflow Automation"],
    outcome:
      "Reduced manual processes and improved operational efficiency across the entire patient journey.",
    accent: "#8b5cf6",
    glowColor: "rgba(139, 92, 246, 0.15)",
    icon: Layers,
    imageLayout: "right",
    gradient: "from-violet-950/80 via-slate-900/60 to-transparent",
    imageBg: "linear-gradient(135deg, #0f0a1a 0%, #1a0d35 40%, #0d0f20 100%)",
    imageAccent: "#8b5cf6",
  },
  {
    id: "03",
    name: "Startup Brand Launch",
    industry: "Startup",
    overview:
      "End-to-end brand identity and digital launch strategy for an emerging business entering a competitive market.",
    services: ["Branding", "Website Design", "Marketing"],
    outcome:
      "Successful market launch with stronger brand visibility and measurable audience engagement.",
    accent: "#3b82f6",
    glowColor: "rgba(59, 130, 246, 0.15)",
    icon: Zap,
    imageLayout: "left",
    gradient: "from-blue-950/80 via-slate-900/60 to-transparent",
    imageBg: "linear-gradient(135deg, #040f20 0%, #0d2040 40%, #081530 100%)",
    imageAccent: "#3b82f6",
  },
  {
    id: "04",
    name: "Real Estate Lead System",
    industry: "Real Estate",
    overview:
      "Lead generation and automation ecosystem designed to improve conversion rates and sales pipeline efficiency.",
    services: ["Marketing", "Automation", "CRM Integration"],
    outcome:
      "Improved lead management and follow-up efficiency with automated nurture sequences.",
    accent: "#a855f7",
    glowColor: "rgba(168, 85, 247, 0.15)",
    icon: TrendingUp,
    imageLayout: "right",
    gradient: "from-purple-950/80 via-slate-900/60 to-transparent",
    imageBg: "linear-gradient(135deg, #100818 0%, #1e0a30 40%, #0e1020 100%)",
    imageAccent: "#a855f7",
  },
];

function MockupIllustration({ project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative w-full h-full"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ minHeight: 420 }}
    >
      {/* Ambient glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        animate={{ opacity: hovered ? 1 : 0.5 }}
        transition={{ duration: 0.5 }}
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${project.glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Main mockup container */}
      <motion.div
        className="relative w-full h-full rounded-2xl overflow-hidden border border-white/[0.06]"
        animate={{ scale: hovered ? 1.02 : 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: project.imageBg, minHeight: 420 }}
      >
        {/* Grid lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id={`grid-${project.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
        </svg>

        {/* Browser chrome mockup */}
        <div className="absolute top-8 left-8 right-8 rounded-xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
          {/* Browser bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]"
            style={{ background: "rgba(255,255,255,0.02)" }}>
            <div className="flex gap-1.5">
              {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
                <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.7 }} />
              ))}
            </div>
            <div className="flex-1 mx-4 rounded px-3 py-1 text-xs font-mono"
              style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.2)" }}>
              vitz.ai/{project.name.toLowerCase().replace(/\s+/g, "-")}
            </div>
          </div>

          {/* Fake content lines */}
          <div className="p-5 space-y-3">
            {/* Hero bar */}
            <motion.div
              className="h-10 rounded-lg"
              style={{ background: `linear-gradient(90deg, ${project.imageAccent}22, ${project.imageAccent}08)`, width: "70%" }}
              animate={{ opacity: hovered ? 1 : 0.6 }}
              transition={{ duration: 0.4 }}
            />
            <div className="flex gap-3">
              {[45, 30, 20].map((w, i) => (
                <div key={i} className="h-2 rounded-full" style={{ width: `${w}%`, background: "rgba(255,255,255,0.08)" }} />
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex-1 h-16 rounded-lg"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }} />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              {[1, 2].map((_, i) => (
                <div key={i} className="h-12 rounded-lg"
                  style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${project.imageAccent}18` }} />
              ))}
            </div>
          </div>
        </div>

        {/* Floating stat card */}
        <motion.div
          className="absolute bottom-8 left-8 rounded-xl px-5 py-4"
          style={{
            background: "rgba(10, 10, 15, 0.85)",
            border: `1px solid ${project.imageAccent}30`,
            backdropFilter: "blur(20px)",
            boxShadow: `0 8px 32px ${project.imageAccent}18`,
          }}
          animate={{ y: hovered ? -4 : 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-xs font-medium mb-1" style={{ color: `${project.imageAccent}` }}>
            {project.industry}
          </div>
          <div className="text-white text-sm font-semibold tracking-tight">{project.name}</div>
        </motion.div>

        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-20"
          style={{ background: `radial-gradient(circle at 100% 0%, ${project.imageAccent}, transparent 70%)` }} />
      </motion.div>
    </motion.div>
  );
}

function CaseStudyBlock({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isLeft = project.imageLayout === "left";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: isLeft ? -40 : 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16 items-center py-20 xl:py-28"
    >
      {/* Subtle row divider */}
      {index > 0 && (
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }} />
      )}

      {/* Image block */}
      <motion.div
        variants={imageVariants}
        className={`relative ${isLeft ? "lg:order-1" : "lg:order-2"}`}
      >
        <MockupIllustration project={project} />
      </motion.div>

      {/* Content block */}
      <div className={`${isLeft ? "lg:order-2" : "lg:order-1"} flex flex-col gap-7`}>
        {/* Project number + industry */}
        <motion.div variants={itemVariants} className="flex items-center gap-4">
          <span
            className="text-xs font-bold tracking-[0.2em] uppercase"
            style={{
              fontFamily: "'DM Mono', 'Fira Code', monospace",
              color: "rgba(255,255,255,0.2)",
            }}
          >
            {project.id}
          </span>
          <div className="h-px flex-1 max-w-8" style={{ background: "rgba(255,255,255,0.1)" }} />
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full"
            style={{
              color: project.accent,
              background: `${project.accent}14`,
              border: `1px solid ${project.accent}28`,
              fontFamily: "'DM Mono', monospace",
            }}
          >
            <Icon size={10} strokeWidth={2.5} />
            {project.industry}
          </span>
        </motion.div>

        {/* Project name */}
        <motion.h3
          variants={itemVariants}
          className="font-bold leading-[1.1] tracking-tight"
          style={{
            fontFamily: "'Syne', 'Cabinet Grotesk', sans-serif",
            fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
            color: "#f8fafc",
            letterSpacing: "-0.02em",
          }}
        >
          {project.name}
        </motion.h3>

        {/* Overview */}
        <motion.p
          variants={itemVariants}
          className="text-base leading-relaxed"
          style={{
            color: "rgba(255,255,255,0.45)",
            fontFamily: "'DM Sans', sans-serif",
            maxWidth: 440,
          }}
        >
          {project.overview}
        </motion.p>

        {/* Services */}
        <motion.div variants={itemVariants} className="flex flex-col gap-3">
          <span
            className="text-[10px] font-semibold tracking-[0.18em] uppercase"
            style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Mono', monospace" }}
          >
            Services Delivered
          </span>
          <div className="flex flex-wrap gap-2">
            {project.services.map((service) => (
              <span
                key={service}
                className="text-xs font-medium px-3 py-1.5 rounded-lg"
                style={{
                  color: "rgba(255,255,255,0.55)",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {service}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Outcome */}
        <motion.div
          variants={itemVariants}
          className="rounded-xl p-5"
          style={{
            background: `${project.accent}08`,
            border: `1px solid ${project.accent}18`,
          }}
        >
          <div
            className="text-[10px] font-semibold tracking-[0.18em] uppercase mb-2"
            style={{ color: project.accent, fontFamily: "'DM Mono', monospace" }}
          >
            Outcome
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans', sans-serif" }}
          >
            {project.outcome}
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div variants={itemVariants}>
          <motion.button
            className="group inline-flex items-center gap-3 text-sm font-semibold"
            style={{ color: project.accent, fontFamily: "'DM Sans', sans-serif" }}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="relative">
              View Project
              <motion.span
                className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                style={{ background: project.accent }}
              />
            </span>
            <motion.div
              className="flex items-center justify-center w-8 h-8 rounded-full"
              style={{ background: `${project.accent}14`, border: `1px solid ${project.accent}28` }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <ArrowUpRight size={14} strokeWidth={2} />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function FeaturedWork() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{
        background: "#080808",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
      `}</style>

      {/* Background elements */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }}>
        {/* Radial noise texture */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
          }}
        />

        {/* Subtle top gradient */}
        <div
          className="absolute top-0 left-0 right-0 h-64"
          style={{ background: "linear-gradient(to bottom, rgba(12,12,12,0.8), transparent)" }}
        />

        {/* Scattered orbs */}
        <div className="absolute top-[15%] left-[5%] w-[500px] max-w-[100vw] h-[500px] max-h-[100vw] rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, #6366f1, transparent 70%)", filter: "blur(80px)" }} />
        <div className="absolute top-[50%] right-[5%] w-[400px] max-w-[100vw] h-[400px] max-h-[100vw] rounded-full opacity-[0.03]"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent 70%)", filter: "blur(80px)" }} />
        <div className="absolute bottom-[20%] left-[30%] w-[600px] max-w-[100vw] h-[600px] max-h-[100vw] rounded-full opacity-[0.025]"
          style={{ background: "radial-gradient(circle, #3b82f6, transparent 70%)", filter: "blur(100px)" }} />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 xl:px-12">

        {/* Section header */}
        <motion.div
          ref={headerRef}
          className="pt-28 xl:pt-36 pb-4"
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Label */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-8 h-px" style={{ background: "rgba(255,255,255,0.15)" }} />
            <span
              className="text-xs font-semibold tracking-[0.22em] uppercase"
              style={{
                color: "rgba(255,255,255,0.3)",
                fontFamily: "'DM Mono', monospace",
              }}
            >
              Featured Work
            </span>
          </div>

          {/* Heading */}
          <h2
            className="font-bold leading-[1.06] tracking-tight mb-6"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
              color: "#f8fafc",
              letterSpacing: "-0.03em",
              maxWidth: 720,
            }}
          >
            A Showcase Of{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Growth, Innovation
            </span>{" "}
            &amp; Execution
          </h2>

          {/* Description */}
          <p
            className="text-base leading-relaxed"
            style={{ color: "rgba(255,255,255,0.4)", maxWidth: 560 }}
          >
            From websites and automation systems to branding and marketing campaigns, every
            project is designed to create measurable business impact.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="pb-28 xl:pb-36">
          {projects.map((project, index) => (
            <CaseStudyBlock key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}