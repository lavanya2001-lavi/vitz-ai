"use client";

import { motion } from "framer-motion";
import { fadeUpVariant } from "@/lib/motion";
import { cn } from "@/utils";

/**
 * Premium feature display card aligned with Vitz.ai Brand tokens.
 */
export default function FeatureCard({ title, description, icon, className = "", ...props }) {
  return (
    <motion.div
      variants={fadeUpVariant}
      whileHover={{ 
        y: -4,
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.7)", // shadow-premium-hover equivalent
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      className={cn(
        "group relative flex flex-col p-8 rounded-3xl border border-border-default bg-card shadow-premium-card transition-colors duration-300",
        className
      )}
      {...props}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-text-primary border border-border-default transition-colors group-hover:bg-text-primary group-hover:text-background">
        {/* Brand visual icon block */}
        <span className="text-xl font-bold font-mono">⚡</span>
      </div>
      <h3 className="mt-6 text-xl font-heading font-semibold text-text-primary tracking-tight">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-text-secondary font-sans">
        {description}
      </p>
    </motion.div>
  );
}
