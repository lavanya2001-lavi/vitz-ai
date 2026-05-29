"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/utils";

// Created once outside the component to avoid React remounting on every render
const MotionLink = motion.create(Link);

/**
 * Premium, custom Button component aligned with Vitz.ai Brand tokens.
 */
export default function Button({
  children,
  onClick,
  href,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-sans font-medium rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 focus:ring-offset-[#09090B] disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary: "bg-white text-zinc-950 hover:bg-zinc-200",
    secondary: "bg-zinc-900 text-white hover:bg-zinc-800 border border-white/10",
    outline: "border border-white/20 bg-transparent text-white hover:bg-white/10 hover:border-white/40",
    ghost: "text-zinc-400 hover:bg-white/5 hover:text-white",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs font-semibold tracking-wider uppercase",
    md: "px-6 py-3 text-sm font-semibold",
    lg: "px-8 py-4 text-base font-semibold",
  };

  const buttonClasses = cn(baseStyles, variants[variant], sizes[size], className);
  const tapSpring = { type: "spring", stiffness: 400, damping: 25 };

  if (href) {
    return (
      <MotionLink
        href={href}
        className={buttonClasses}
        whileTap={{ scale: 0.97 }}
        transition={tapSpring}
        {...props}
      >
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.97 }}
      transition={tapSpring}
      {...props}
    >
      {children}
    </motion.button>
  );
}
