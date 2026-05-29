"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  TrendingUp,
  Cpu,
  Zap,
  BarChart2,
  Layers,
  CheckCircle2,
  ArrowRight,
  Loader2,
  Sparkles,
} from "lucide-react";
import { fadeUpVariant, staggerContainer } from "@/lib/motion";

/* ─── Data ──────────────────────────────────────────────────────────────── */

const SERVICES = [
  "Website Development",
  "Web & App Development",
  "AI & Automation",
  "Branding & Creative",
  "Marketing & Growth",
  "Sales Infrastructure",
];

const INDUSTRIES = [
  "Healthcare",
  "Real Estate",
  "Finance & Fintech",
  "Retail & E-commerce",
  "Hospitality",
  "Education",
  "Technology / SaaS",
  "Professional Services",
  "Other",
];

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Growth Roadmap",
    desc: "Receive strategic recommendations tailored to your business goals.",
    accent: "#6366f1",
  },
  {
    icon: Cpu,
    title: "Technology Assessment",
    desc: "Identify opportunities to improve operations and efficiency.",
    accent: "#8b5cf6",
  },
  {
    icon: Zap,
    title: "Automation Opportunities",
    desc: "Discover workflows that can save time and increase productivity.",
    accent: "#6366f1",
  },
  {
    icon: BarChart2,
    title: "Marketing Insights",
    desc: "Explore ways to improve visibility, lead generation, and growth.",
    accent: "#8b5cf6",
  },
  {
    icon: Layers,
    title: "Business Strategy Discussion",
    desc: "Get expert guidance on building scalable systems for long-term success.",
    accent: "#a855f7",
  },
];

const TRUST_ITEMS = [
  "Strategy-First Approach",
  "Tailored Recommendations",
  "Business-Focused Solutions",
  "Long-Term Growth Mindset",
];

/* ─── Sub-components ────────────────────────────────────────────────────── */

function FloatingLabel({ label, id, error, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[10px] font-semibold uppercase tracking-[0.18em]"
        style={{ color: "rgba(255,255,255,0.28)", fontFamily: "'DM Mono', monospace" }}
      >
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-xs"
            style={{ color: "#f87171", fontFamily: "'DM Sans', sans-serif" }}
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputBase = {
  width: "100%",
  borderRadius: "12px",
  padding: "12px 16px",
  fontSize: "14px",
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "#f8fafc",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
  fontFamily: "'DM Sans', sans-serif",
};

function StyledInput({ register, id, placeholder, type = "text", onFocus, onBlur, style = {} }) {
  return (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      {...register}
      onFocus={onFocus}
      onBlur={onBlur}
      style={{ ...inputBase, ...style }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(99,102,241,0.35)";
      }}
      onMouseLeave={(e) => {
        if (document.activeElement !== e.currentTarget) {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
        }
      }}
    />
  );
}

function StyledSelect({ register, id, children, onFocus, onBlur }) {
  return (
    <select
      id={id}
      {...register}
      onFocus={onFocus}
      onBlur={onBlur}
      style={{
        ...inputBase,
        appearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.3)' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 14px center",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(99,102,241,0.35)"; }}
      onMouseLeave={(e) => {
        if (document.activeElement !== e.currentTarget)
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
      }}
    >
      {children}
    </select>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */

export default function ConsultationSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const onSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  const focusStyle = focused
    ? { borderColor: "rgba(99,102,241,0.55)", boxShadow: "0 0 0 3px rgba(99,102,241,0.1)" }
    : {};

  const mkFocus = (id) => ({
    onFocus: () => setFocused(id),
    onBlur: () => setFocused(null),
  });

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="relative overflow-hidden py-28 md:py-36 border-t"
      style={{
        background: "#080808",
        borderColor: "rgba(255,255,255,0.06)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
        ::placeholder { color: rgba(255,255,255,0.2) !important; }
        select option { background: #111118; color: #f8fafc; }
      `}</style>

      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] max-w-[100vw] h-[400px] rounded-full blur-[140px]"
          style={{ background: "rgba(99,102,241,0.08)" }} />
        <div className="absolute bottom-0 right-0 w-[400px] max-w-[100vw] h-[400px] rounded-full blur-[120px]"
          style={{ background: "rgba(168,85,247,0.05)" }} />
        <div
          className="absolute inset-0 opacity-[0.013]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8">

        {/* Section header */}
        <motion.div variants={staggerContainer} className="mb-16 md:mb-20">
          <motion.div variants={fadeUpVariant} className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px" style={{ background: "rgba(255,255,255,0.12)" }} />
            <span
              className="text-[10px] font-semibold tracking-[0.22em] uppercase"
              style={{ color: "#8b5cf6", fontFamily: "'DM Mono', monospace" }}
            >
              Book A Consultation
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUpVariant}
            className="font-bold leading-[1.06] tracking-tight mb-5"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
              color: "#f8fafc",
              letterSpacing: "-0.03em",
              maxWidth: 680,
            }}
          >
            Let's Discuss Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Growth Strategy
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="text-base leading-relaxed"
            style={{ color: "rgba(255,255,255,0.4)", maxWidth: 560 }}
          >
            Whether you're launching a new business, scaling operations, exploring automation
            opportunities, or strengthening your digital presence, our team is ready to help
            you identify the right path forward.
          </motion.p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px] gap-10 xl:gap-14 items-start">

          {/* ── LEFT: Form ───────────────────────────────────────────── */}
          <motion.div variants={fadeUpVariant}>
            <div
              className="rounded-2xl p-7 md:p-10"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center gap-6 py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{
                        background: "rgba(99,102,241,0.12)",
                        border: "1px solid rgba(99,102,241,0.25)",
                      }}
                    >
                      <CheckCircle2 size={28} style={{ color: "#8b5cf6" }} />
                    </motion.div>
                    <div>
                      <h3
                        className="text-2xl font-bold mb-3"
                        style={{ fontFamily: "'Syne', sans-serif", color: "#f8fafc", letterSpacing: "-0.02em" }}
                      >
                        Consultation Booked
                      </h3>
                      <p className="text-sm leading-relaxed max-w-xs mx-auto" style={{ color: "rgba(255,255,255,0.4)" }}>
                        Our team will review your details and reach out within 24 hours to confirm your session.
                      </p>
                    </div>
                    <div
                      className="flex items-center gap-2 text-xs px-4 py-2 rounded-full"
                      style={{
                        color: "#8b5cf6",
                        background: "rgba(139,92,246,0.1)",
                        border: "1px solid rgba(139,92,246,0.2)",
                        fontFamily: "'DM Mono', monospace",
                      }}
                    >
                      <Sparkles size={11} />
                      Strategy call incoming
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-6"
                  >
                    {/* Row 1 — name + email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FloatingLabel label="Full Name" id="name" error={errors.name?.message}>
                        <StyledInput
                          id="name"
                          placeholder="Alex Johnson"
                          register={register("name", { required: "Full name is required" })}
                          {...mkFocus("name")}
                          style={focused === "name" ? focusStyle : {}}
                        />
                      </FloatingLabel>
                      <FloatingLabel label="Email Address" id="email" error={errors.email?.message}>
                        <StyledInput
                          id="email"
                          type="email"
                          placeholder="alex@company.com"
                          register={register("email", {
                            required: "Email is required",
                            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
                          })}
                          {...mkFocus("email")}
                          style={focused === "email" ? focusStyle : {}}
                        />
                      </FloatingLabel>
                    </div>

                    {/* Row 2 — phone + company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FloatingLabel label="Phone Number" id="phone" error={errors.phone?.message}>
                        <StyledInput
                          id="phone"
                          type="tel"
                          placeholder="+61 400 000 000"
                          register={register("phone", { required: "Phone number is required" })}
                          {...mkFocus("phone")}
                          style={focused === "phone" ? focusStyle : {}}
                        />
                      </FloatingLabel>
                      <FloatingLabel label="Company Name" id="company" error={errors.company?.message}>
                        <StyledInput
                          id="company"
                          placeholder="Acme Corp"
                          register={register("company", { required: "Company name is required" })}
                          {...mkFocus("company")}
                          style={focused === "company" ? focusStyle : {}}
                        />
                      </FloatingLabel>
                    </div>

                    {/* Row 3 — industry + service */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FloatingLabel label="Business Industry" id="industry" error={errors.industry?.message}>
                        <StyledSelect
                          id="industry"
                          register={register("industry", { required: "Select your industry" })}
                          {...mkFocus("industry")}
                        >
                          <option value="">Select industry</option>
                          {INDUSTRIES.map((i) => (
                            <option key={i} value={i}>{i}</option>
                          ))}
                        </StyledSelect>
                      </FloatingLabel>
                      <FloatingLabel label="Service Interested In" id="service" error={errors.service?.message}>
                        <StyledSelect
                          id="service"
                          register={register("service", { required: "Select a service" })}
                          {...mkFocus("service")}
                        >
                          <option value="">Select service</option>
                          {SERVICES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </StyledSelect>
                      </FloatingLabel>
                    </div>

                    {/* Project details */}
                    <FloatingLabel label="Project Details" id="details" error={errors.details?.message}>
                      <textarea
                        id="details"
                        rows={5}
                        placeholder="Tell us about your business, goals, current challenges, and timeline…"
                        {...register("details", { required: "Please provide some project details" })}
                        onFocus={() => setFocused("details")}
                        onBlur={() => setFocused(null)}
                        style={{
                          ...inputBase,
                          resize: "none",
                          ...(focused === "details" ? focusStyle : {}),
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(99,102,241,0.35)"; }}
                        onMouseLeave={(e) => {
                          if (document.activeElement !== e.currentTarget)
                            e.currentTarget.style.borderColor = focused === "details"
                              ? "rgba(99,102,241,0.55)"
                              : "rgba(255,255,255,0.08)";
                        }}
                      />
                    </FloatingLabel>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={!loading ? { scale: 1.015 } : {}}
                      whileTap={!loading ? { scale: 0.985 } : {}}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="relative w-full flex items-center justify-center gap-3 rounded-xl py-4 text-sm font-semibold overflow-hidden"
                      style={{
                        background: loading
                          ? "rgba(99,102,241,0.4)"
                          : "linear-gradient(135deg, #6366f1 0%, #8b5cf6 60%, #a855f7 100%)",
                        color: "#fff",
                        border: "none",
                        cursor: loading ? "not-allowed" : "pointer",
                        letterSpacing: "0.01em",
                        fontFamily: "'DM Sans', sans-serif",
                        boxShadow: loading ? "none" : "0 8px 32px rgba(99,102,241,0.25)",
                      }}
                    >
                      {/* Shimmer */}
                      {!loading && (
                        <motion.div
                          className="absolute inset-0 opacity-0 hover:opacity-100"
                          style={{
                            background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%)",
                            transition: "opacity 0.3s",
                          }}
                        />
                      )}
                      {loading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Booking Consultation…
                        </>
                      ) : (
                        <>
                          Book Consultation
                          <ArrowRight size={16} strokeWidth={2} />
                        </>
                      )}
                    </motion.button>

                    <p className="text-center text-xs" style={{ color: "rgba(255,255,255,0.2)", fontFamily: "'DM Mono', monospace" }}>
                      No commitment required · Response within 24 hours
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ── RIGHT: Benefits card ──────────────────────────────────── */}
          <motion.div variants={fadeUpVariant} className="flex flex-col gap-6">

            {/* Benefits card */}
            <div
              className="rounded-2xl p-7 md:p-8"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Card header */}
              <div className="mb-7">
                <span
                  className="text-[10px] font-semibold tracking-[0.2em] uppercase"
                  style={{ color: "rgba(255,255,255,0.25)", fontFamily: "'DM Mono', monospace" }}
                >
                  What You'll Get
                </span>
              </div>

              {/* Benefits list */}
              <div className="flex flex-col gap-5">
                {BENEFITS.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <motion.div
                      key={b.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ x: 4 }}
                      className="flex items-start gap-4 group"
                    >
                      <motion.div
                        className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center mt-0.5"
                        style={{
                          background: `${b.accent}12`,
                          border: `1px solid ${b.accent}22`,
                        }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.25 }}
                      >
                        <Icon size={15} style={{ color: b.accent }} strokeWidth={2} />
                      </motion.div>
                      <div>
                        <h4
                          className="text-sm font-semibold mb-1"
                          style={{ color: "#f8fafc", fontFamily: "'Syne', sans-serif", letterSpacing: "-0.01em" }}
                        >
                          {b.title}
                        </h4>
                        <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.38)" }}>
                          {b.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="my-7 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />

              {/* Trust indicators */}
              <div className="flex flex-col gap-3">
                {TRUST_ITEMS.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)" }}
                    >
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4L3.2 5.8L6.5 2.2" stroke="#8b5cf6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom accent card */}
            <motion.div
              className="rounded-2xl p-6 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.06) 100%)",
                border: "1px solid rgba(99,102,241,0.15)",
              }}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20"
                style={{ background: "radial-gradient(circle, #a855f7, transparent 70%)" }} />
              <div className="relative">
                <Sparkles size={18} className="mb-3" style={{ color: "#8b5cf6" }} />
                <p
                  className="text-sm font-semibold mb-1"
                  style={{ color: "#f8fafc", fontFamily: "'Syne', sans-serif", letterSpacing: "-0.01em" }}
                >
                  Free 30-min strategy call
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>
                  No obligation. No hard sell. Just a focused conversation about your business goals.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}