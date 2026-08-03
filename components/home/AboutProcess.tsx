"use client";

import type React from "react";
import { motion } from "framer-motion";
import { Aperture, Brain, Layers, Sparkles } from "lucide-react";
import { projectImages } from "@/lib/home-data";

interface Step {
  title: string;
  tag: string;
  icon: React.ElementType;
  detail: string;
}

const steps: Step[] = [
  { title: "Gather Record", tag: "DISCOVERY", icon: Aperture, detail: "Key documents, facts, and objectives become a reliable case foundation." },
  { title: "Analyze Risk", tag: "ANALYSIS", icon: Brain, detail: "Legal exposure, obligations, and leverage points are translated into practical guidance." },
  { title: "Structure Strategy", tag: "ADVOCACY", icon: Layers, detail: "Arguments, timelines, and negotiation paths are organized for decisive action." },
  { title: "Refine Counsel", tag: "COUNSEL", icon: Sparkles, detail: "Clear recommendations help clients move forward with confidence." }
];

export default function AboutProcess() {
  return (
    <section id="about" className="bg-[#080808] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div className="relative" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}>
          <div className="absolute -inset-6 rounded-[2rem] bg-[#00BFA5]/10 blur-3xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
            <motion.img src={projectImages[3]} alt="Vibrant tech-forward workspace representing Micah Thorner's modern legal practice" className="w-full h-full object-cover saturate-150 brightness-110 transition-all duration-700" whileHover={{ scale: 1.04 }} transition={{ duration: 0.5 }} loading="lazy" />
          </div>
          <span className="hidden lg:block absolute -left-16 top-1/2 -translate-y-1/2 -rotate-90 font-body text-xs uppercase tracking-[0.3em] text-white/20 whitespace-nowrap">Meet Micah — 2025</span>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
          <motion.p variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="font-body text-xs uppercase tracking-[0.25em] text-[#00BFA5] mb-5">Practice philosophy</motion.p>
          <motion.h2 variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="font-display text-[clamp(2.75rem,5vw,5rem)] font-black leading-none tracking-tight text-white mb-8">Meet Micah</motion.h2>
          <motion.p variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="font-body text-lg leading-relaxed text-white/60 max-w-xl mb-6">Micah Thorner focuses on rigorous legal analysis, practical strategy, and client advocacy. His work turns complex records and regulations into clear paths forward.</motion.p>
          <motion.p variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="font-body text-lg leading-relaxed text-white/60 max-w-xl mb-12">Where judgment meets precision.</motion.p>
          <div id="process" className="border-t border-white/10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.title} variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="group grid grid-cols-12 gap-5 border-b border-white/10 py-7 hover:bg-white/[0.02] transition-colors duration-300">
                  <span className="col-span-2 font-body text-xs text-white/30 pt-2">0{index + 1}</span>
                  <div className="col-span-7 flex items-start gap-4">
                    <Icon className="w-6 h-6 text-[#00BFA5] shrink-0 mt-1" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-[#00BFA5] transition-colors">{step.title}</h3>
                      <p className="font-body text-sm text-white/40 mt-2 max-h-0 group-hover:max-h-12 overflow-hidden transition-all duration-300">{step.detail}</p>
                    </div>
                  </div>
                  <span className="col-span-3 font-body text-[10px] uppercase tracking-[0.25em] text-white/30 pt-2 text-right">{step.tag}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}