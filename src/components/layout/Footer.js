"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";
import { BRAND_NAME, NAVIGATION_LINKS, SOCIAL_LINKS, CONTACT_INFO } from "@/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative w-full overflow-hidden"
      style={{ background: "#050505", fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
      `}</style>

      {/* ── Top border accent ─────────────────────────────────────── */}
      <div className="relative h-px w-full">
        <div className="absolute inset-0" style={{ background: "rgba(255,255,255,0.06)" }} />
        <div
          className="absolute left-1/2 -translate-x-1/2 h-px"
          style={{
            width: "40%",
            background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)",
          }}
        />
      </div>

      {/* ── Background glow ──────────────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] max-w-[100vw] h-[400px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute top-0 right-0 w-[400px] max-w-[100vw] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.04) 0%, transparent 70%)", filter: "blur(80px)" }}
        />
        {/* Noise */}
        <div
          className="absolute inset-0 opacity-[0.012]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8">

        {/* ── Main grid ────────────────────────────────────────────── */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">

          {/* Brand — col-span 4 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="md:col-span-4 flex flex-col gap-6"
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <motion.div
                whileHover={{ rotate: 8, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative h-8 w-8 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 60%, #a855f7 100%)",
                  boxShadow: "0 4px 16px rgba(99,102,241,0.35)",
                }}
              >
                <div
                  className="absolute inset-0 opacity-30"
                  style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 60%)" }}
                />
                <span className="relative text-base font-bold text-white select-none" style={{ fontFamily: "'Syne', sans-serif" }}>V</span>
              </motion.div>
              <span
                className="text-lg font-bold tracking-tight text-white select-none"
                style={{ fontFamily: "'Syne', sans-serif", letterSpacing: "-0.02em" }}
              >
                {BRAND_NAME}
              </span>
            </Link>

            <p className="text-sm leading-7 max-w-[260px]" style={{ color: "rgba(255,255,255,0.35)" }}>
              Building digital-first businesses for the future. AI, technology, and marketing — unified.
            </p>

            {/* WhatsApp */}
            <motion.a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 3 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-2.5 text-xs font-semibold w-fit px-3.5 py-2 rounded-xl"
              style={{
                color: "#25D366",
                background: "rgba(37,211,102,0.08)",
                border: "1px solid rgba(37,211,102,0.18)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              WhatsApp Us
            </motion.a>
          </motion.div>

          {/* Navigation — col-span 2 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="md:col-span-2 flex flex-col gap-5"
          >
            <span
              className="text-[10px] font-semibold tracking-[0.2em] uppercase"
              style={{ color: "rgba(255,255,255,0.22)", fontFamily: "'DM Mono', monospace" }}
            >
              Explore
            </span>
            <ul className="flex flex-col gap-3">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group inline-flex items-center gap-1.5">
                    <motion.span
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,0.38)", fontFamily: "'DM Sans', sans-serif" }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.85)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.38)"; }}
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact — col-span 1 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={3}
            className="md:col-span-3 flex flex-col gap-5"
          >
            <span
              className="text-[10px] font-semibold tracking-[0.2em] uppercase"
              style={{ color: "rgba(255,255,255,0.22)", fontFamily: "'DM Mono', monospace" }}
            >
              Contact
            </span>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={13} className="mt-0.5 flex-shrink-0" style={{ color: "rgba(139,92,246,0.7)" }} />
                <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}>
                  {CONTACT_INFO.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={13} className="flex-shrink-0" style={{ color: "rgba(139,92,246,0.7)" }} />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-sm transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={13} className="flex-shrink-0" style={{ color: "rgba(139,92,246,0.7)" }} />
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="text-sm transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Connect — col-span 3 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={4}
            className="md:col-span-3 flex flex-col gap-5"
          >
            <span
              className="text-[10px] font-semibold tracking-[0.2em] uppercase"
              style={{ color: "rgba(255,255,255,0.22)", fontFamily: "'DM Mono', monospace" }}
            >
              Connect
            </span>
            <div className="flex flex-col gap-2">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.2 }}
                  className="text-sm w-fit"
                  style={{ color: "rgba(255,255,255,0.38)", fontFamily: "'DM Sans', sans-serif" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.85)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.38)"; }}
                >
                  {social.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Bottom bar ───────────────────────────────────────────── */}
        <div
          className="py-7 flex flex-col sm:flex-row items-center justify-between gap-4 border-t"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <p
            className="text-xs"
            style={{ color: "rgba(255,255,255,0.18)", fontFamily: "'DM Mono', monospace" }}
          >
            © {currentYear} {BRAND_NAME}. All rights reserved.
          </p>

          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#8b5cf6" }} />
            <span
              className="text-xs mx-3"
              style={{ color: "rgba(255,255,255,0.12)", fontFamily: "'DM Mono', monospace" }}
            >
              ·
            </span>
            <div className="flex gap-5">
              {[{ label: "Privacy Policy", href: "#" }, { label: "Terms of Use", href: "#" }].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-xs transition-colors duration-200"
                  style={{ color: "rgba(255,255,255,0.22)", fontFamily: "'DM Mono', monospace" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.6)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.22)"; }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}