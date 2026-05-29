"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Hospital,
  Rocket,
  Globe2,
  ShoppingBag,
  Briefcase,
  Landmark,
} from "lucide-react";

import { fadeUpVariant, staggerContainer } from "@/lib/motion";

const industryIcons = {
  Healthcare: Hospital,
  Startups: Rocket,
  SMEs: Building2,
  "Real Estate": Landmark,
  "International Businesses": Globe2,
  Retail: ShoppingBag,
  "Service-Based Businesses": Briefcase,
};

export default function IndustriesSection() {
  const industries = [
    {
      title: "Healthcare",
      description:
        "Helping healthcare providers improve patient engagement, automate workflows, and strengthen their digital presence.",
    },
    {
      title: "Startups",
      description:
        "From launch to scale, we help startups build strong foundations with technology, branding, and growth systems.",
    },
    {
      title: "SMEs",
      description:
        "Empowering growing businesses with scalable systems, automation, and customer acquisition strategies.",
    },
    {
      title: "Real Estate",
      description:
        "Modern marketing, lead generation, and automation solutions designed for real estate businesses.",
    },
    {
      title: "International Businesses",
      description:
        "Supporting global brands with modern digital infrastructure and growth-focused solutions.",
    },
    {
      title: "Retail",
      description:
        "Driving customer engagement, operational efficiency, and online growth through smart technology.",
    },
    {
      title: "Service-Based Businesses",
      description:
        "Helping service businesses streamline operations, improve visibility, and scale effectively.",
    },
  ];

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="relative overflow-hidden border-t border-white/10 bg-[#09090B] py-16 md:py-20"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] -translate-x-1/2 rounded-full bg-[#3B82F6]/10 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        {/* Heading */}
        <motion.div
          variants={staggerContainer}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <motion.span
            variants={fadeUpVariant}
            className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-[#8B5CF6]"
          >
            Industries We Empower
          </motion.span>

          <motion.h2
            variants={fadeUpVariant}
            className="mt-4 font-heading text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl"
          >
            Built For Ambitious Businesses.
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="mt-6 text-lg leading-relaxed text-zinc-400"
          >
            Our ecosystem adapts to the unique challenges of different industries. Compliance-ready infrastructure, international standards, and unified technology + AI + marketing strategies built to scale globally.
          </motion.p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {industries.map((industry, index) => {
            const Icon = industryIcons[industry.title];

            const isLast =
              industries.length % 3 === 1 &&
              index === industries.length - 1;

            return (
              <motion.div
                key={industry.title}
                variants={fadeUpVariant}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-500 hover:border-[#3B82F6]/30 ${
                  isLast ? "xl:col-start-2" : ""
                }`}
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 via-transparent to-[#8B5CF6]/10" />
                </div>

                {/* Icon */}
                <div className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                  <Icon
                    size={26}
                    className="text-[#3B82F6] transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="mb-3 text-2xl font-semibold text-white">
                    {industry.title}
                  </h3>

                  <p className="leading-relaxed text-zinc-400">
                    {industry.description}
                  </p>
                </div>

                {/* Bottom Line */}
                <div className="relative z-10 mt-8 flex items-center gap-2">
                  <div className="h-px flex-1 bg-gradient-to-r from-[#3B82F6]/40 to-transparent" />
                  <span className="text-xs uppercase tracking-widest text-zinc-500">
                    Industry Focus
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}