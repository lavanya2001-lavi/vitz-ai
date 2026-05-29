"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { NAVIGATION_LINKS, BRAND_NAME } from "@/constants";
import { cn } from "@/utils";
import { Menu, X, ArrowUpRight } from "lucide-react";

/**
 * Vitz.ai — Premium floating navbar.
 * Matte black · Indigo-violet accent palette · Syne + DM Sans typography
 */
export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 40));
    return unsub;
  }, [scrollY]);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
      `}</style>

      {/* ── Floating pill navbar ─────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-4 pointer-events-none">
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="pointer-events-auto w-full"
          style={{ maxWidth: 1120 }}
        >
          <motion.div
            animate={{
              backgroundColor: scrolled ? "rgba(8,8,8,0.88)" : "rgba(8,8,8,0.55)",
              borderColor: scrolled ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.06)",
              boxShadow: scrolled
                ? "0 8px 40px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.04) inset, 0 0 0 1px rgba(99,102,241,0.06)"
                : "0 4px 24px rgba(0,0,0,0.3)",
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative flex items-center justify-between rounded-2xl border px-5 py-3"
            style={{ backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}
          >

            {/* Subtle top-edge glow line */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 h-px rounded-full pointer-events-none"
              style={{
                width: "60%",
                background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.35), transparent)",
              }}
            />

            {/* ── Logo ───────────────────────────────────────────── */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <motion.div
                whileHover={{ rotate: 8, scale: 1.05 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-8 w-8 rounded-xl flex items-center justify-center overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 60%, #a855f7 100%)",
                  boxShadow: "0 4px 16px rgba(99,102,241,0.35)",
                }}
              >
                {/* Inner shimmer */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 60%)" }}
                />
                <span
                  className="relative text-base font-bold text-white select-none"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  V
                </span>
              </motion.div>

              <span
                className="text-[17px] font-bold tracking-tight text-white transition-colors group-hover:text-zinc-300 select-none"
                style={{ fontFamily: "'Syne', sans-serif", letterSpacing: "-0.02em" }}
              >
                {BRAND_NAME}
              </span>
            </Link>

            {/* ── Desktop nav ────────────────────────────────────── */}
            <nav className="hidden md:flex items-center gap-1">
              {NAVIGATION_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link key={link.href} href={link.href} className="relative group px-3 py-2 rounded-lg">
                    {/* Active/hover bg */}
                    <motion.span
                      className="absolute inset-0 rounded-lg"
                      animate={{
                        backgroundColor: isActive
                          ? "rgba(99,102,241,0.1)"
                          : "rgba(255,255,255,0)",
                      }}
                      whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                      transition={{ duration: 0.2 }}
                    />

                    {/* Active dot */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                        style={{ background: "#8b5cf6" }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}

                    <span
                      className={cn(
                        "relative text-[13px] font-medium transition-colors duration-200",
                        isActive ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                      )}
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* ── Right side ─────────────────────────────────────── */}
            <div className="flex items-center gap-3">
              {/* CTA button */}
              <Link href="/contact" className="hidden md:block">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex items-center gap-2 overflow-hidden rounded-xl px-4 py-2"
                  style={{
                    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 60%, #a855f7 100%)",
                    boxShadow: "0 4px 20px rgba(99,102,241,0.3)",
                  }}
                >
                  {/* Shimmer overlay */}
                  <motion.div
                    className="absolute inset-0 opacity-0 hover:opacity-100"
                    whileHover={{ opacity: 1 }}
                    style={{
                      background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)",
                    }}
                  />
                  <span
                    className="relative text-[13px] font-semibold text-white select-none"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Book Consultation
                  </span>
                  <ArrowUpRight size={13} strokeWidth={2.5} className="relative text-white/80" />
                </motion.div>
              </Link>

              {/* Mobile hamburger */}
              <motion.button
                className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                onClick={() => setMobileOpen((v) => !v)}
                whileTap={{ scale: 0.92 }}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -45, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 45, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={16} className="text-white" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 45, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -45, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={16} className="text-zinc-400" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.div>
        </motion.header>
      </div>

      {/* ── Mobile menu ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/60"
              style={{ backdropFilter: "blur(4px)" }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[82px] left-4 right-4 z-50 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(10,10,12,0.96)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(24px)",
                boxShadow: "0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(99,102,241,0.08)",
              }}
            >
              {/* Top accent line */}
              <div
                className="h-px w-full"
                style={{ background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)" }}
              />

              <div className="p-5 flex flex-col gap-1">
                {NAVIGATION_LINKS.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={link.href}
                        className="flex items-center justify-between px-4 py-3 rounded-xl transition-colors"
                        style={{
                          background: isActive ? "rgba(99,102,241,0.1)" : "transparent",
                          border: isActive ? "1px solid rgba(99,102,241,0.18)" : "1px solid transparent",
                        }}
                      >
                        <span
                          className={cn(
                            "text-sm font-medium",
                            isActive ? "text-white" : "text-zinc-400"
                          )}
                          style={{ fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {link.label}
                        </span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#8b5cf6" }} />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Mobile CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: NAVIGATION_LINKS.length * 0.05 + 0.05 }}
                  className="mt-3 pt-4"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <Link href="/contact" className="block">
                    <div
                      className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold text-white"
                      style={{
                        background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 60%, #a855f7 100%)",
                        fontFamily: "'DM Sans', sans-serif",
                        boxShadow: "0 4px 20px rgba(99,102,241,0.3)",
                      }}
                    >
                      Book Consultation
                      <ArrowUpRight size={14} strokeWidth={2.5} />
                    </div>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}