"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";
import { projectImages } from "@/lib/home-data";

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % projectImages.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-[#080808] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={projectImages[index]}
          src={projectImages[index]}
          alt="Vibrant tech-forward workspace supporting legal strategy and digital analysis"
          className="absolute inset-0 w-full h-full object-cover saturate-150 brightness-110"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1 }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808]/30" />
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#00BFA5]/25 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[520px] h-[520px] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-8 text-center"
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.div variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.06] rounded-full px-4 py-1.5 text-sm text-white/60 mb-8 font-body">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00BFA5] animate-pulse" />
          Legal Practice Portfolio
        </motion.div>
        <motion.h1 variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} className="font-display text-[clamp(3.8rem,9vw,8rem)] font-black leading-[0.9] tracking-tight bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent mb-6">
          Legal Work Built on Clarity and Trust.
        </motion.h1>
        <motion.p variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="font-body text-lg text-white/60 max-w-xl mx-auto mb-10 leading-relaxed">
          Selected matters and professional initiatives by Micah Thorner.
        </motion.p>
        <motion.div variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/#portfolio">
            <Button variant="on-dark" size="lg">View Legal Projects</Button>
          </Link>
          <Link href="/#about">
            <Button variant="default" size="lg">Learn About Micah</Button>
          </Link>
        </motion.div>
        <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-10 font-body text-sm text-white/40">
          <span className="text-white/40">7 featured matters</span>
          <span className="text-white/25">·</span>
          <span className="text-white/40">Compliance strategy</span>
          <span className="text-white/25">·</span>
          <span className="text-white/40">Client-centered counsel</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
