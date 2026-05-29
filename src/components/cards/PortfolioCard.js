"use client";

import { motion } from "framer-motion";
import { fadeUpVariant } from "@/lib/motion";
import { cn } from "@/utils";

/**
 * Premium portfolio / project display card aligned with Vitz.ai brand tokens.
 */
export default function PortfolioCard({ title, client, category, metric, className = "", ...props }) {
  return (
    <motion.div
      variants={fadeUpVariant}
      whileHover={{ 
        y: -4,
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.7)",
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-border-default bg-card shadow-premium-card transition-colors duration-500",
        className
      )}
      {...props}
    >
      {/* Visual background placeholder */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/40 to-transparent opacity-60 z-10 transition-opacity group-hover:opacity-80" />
        <div className="text-4xl font-bold font-mono text-border-default select-none transition-transform duration-700 group-hover:scale-110 tracking-widest">
          VITZ.AI
        </div>
        {metric && (
          <div className="absolute top-4 right-4 z-20 rounded-full bg-card/90 px-4 py-1.5 text-xs font-semibold text-text-primary backdrop-blur-sm border border-border-default shadow-sm">
            {metric}
          </div>
        )}
      </div>

      <div className="p-6 border-t border-border-default">
        <div className="flex items-center gap-2 text-xs font-medium text-text-secondary font-sans">
          <span>{client}</span>
          <span className="h-1 w-1 rounded-full bg-border-default" />
          <span>{category}</span>
        </div>
        <h3 className="mt-3 text-lg font-heading font-semibold text-text-primary tracking-tight">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}
