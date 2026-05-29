"use client";

import { motion } from "framer-motion";
import { fadeUpVariant, staggerContainer, ambientPulseVariant } from "@/lib/motion";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#09090B] py-20 md:py-24 border-t border-white/10">
      
      {/* Deep Immersive Core Glow */}
      <motion.div
        variants={ambientPulseVariant}
        animate="animate"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] max-w-[100vw] max-h-[100vw] rounded-full bg-gradient-to-br from-[#3B82F6]/10 to-[#8B5CF6]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-4xl px-6 md:px-8 text-center z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center gap-8"
        >
          <motion.h2 variants={fadeUpVariant} className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.04em] text-white leading-[1.05]">
            Ready to transform <br/>
            <span className="italic font-light text-zinc-500">your business?</span>
          </motion.h2>

          <motion.p variants={fadeUpVariant} className="font-sans text-xl text-zinc-400 leading-relaxed max-w-2xl">
            Book a complimentary ecosystem audit. We'll analyze your current infrastructure, identify growth opportunities, and engineer an exact roadmap for scaling operations, automating workflows, and capturing market share.
          </motion.p>

          <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 w-full">
            <a 
              href="/contact" 
              className="w-full sm:w-auto min-w-[240px] inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition-all hover:bg-zinc-200 hover:scale-[0.98]"
            >
              Book Consultation
            </a>
            
            {/* WhatsApp CTA */}
            <a 
              href="https://wa.me/1234567890" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-w-[240px] inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 px-8 py-4 text-sm font-semibold text-[#25D366] transition-all hover:bg-[#25D366]/20 hover:scale-[0.98]"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
