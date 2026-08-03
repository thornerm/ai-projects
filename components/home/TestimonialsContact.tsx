"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowRight, Mail, Linkedin, Instagram } from 'lucide-react';

const vibrantTechWorkspace = "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3w4MjIzNjV8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlfGVufDB8MHx8fDE3ODI5MTc4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1200&h=800";
const modernBusinessTechnology = "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3w4MjIzNjV8MXwxfHNlYXJjaHwxfHxidXNpbmVzc3xlbnwwfDB8fHwxNzgyOTE3ODkyfDA&ixlib=rb-4.1.0&q=80&w=1200&h=800";

const testimonials = [
  {
    quote: "Clear analysis, steady judgment, and guidance we could act on immediately.",
    name: "Alex Rivera",
    role: "General Counsel",
    avatar: vibrantTechWorkspace
  },
  {
    quote: "Micah brings structure to complex legal questions without losing sight of the client goal.",
    name: "Jessica Lin",
    role: "Managing Partner",
    avatar: modernBusinessTechnology
  }
];

export default function TestimonialsContact() {
  const handleEmail = () => {
    window.location.href = "mailto:micah@prolawpc.com";
  };

  return (
    <section id="contact" className="bg-[#0d0d0d] py-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} className="mb-16 text-center">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-[#00BFA5] mb-5">Professional references</p>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.75rem)] font-black leading-none tracking-tight text-white">Trusted Voices</h2>
        </motion.div>
        <motion.div className="grid md:grid-cols-2 gap-px bg-white/10 mb-24" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}>
          {testimonials.map((item) => (
            <motion.article key={item.name} variants={{ hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } }} className="bg-[#0d0d0d] p-8 md:p-12 min-h-[300px] flex flex-col justify-between">
              <blockquote className="font-display text-3xl italic leading-tight text-white">“{item.quote}”</blockquote>
              <div className="mt-10 flex items-center gap-4">
                <img src={item.avatar} alt={`Vibrant tech-forward reference image for ${item.name}`} className="w-14 h-14 rounded-full object-cover border border-white/10 saturate-150 brightness-110" loading="lazy" />
                <div>
                  <p className="font-body text-sm font-bold uppercase tracking-wider text-white">{item.name}</p>
                  <p className="font-body text-xs uppercase tracking-widest text-white/40 mt-1">{item.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
        <motion.div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.03] p-10 md:p-16 text-center" initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-80px" }}>
          <div className="absolute top-[-30%] left-[10%] w-[420px] h-[420px] rounded-full bg-[#00BFA5]/20 blur-[100px] pointer-events-none" />
          <div className="relative z-10">
            <p className="font-body text-xs uppercase tracking-[0.25em] text-[#00BFA5] mb-5">Connect</p>
            <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] font-black uppercase leading-none tracking-tighter text-white mb-8">Discuss the Matter</h2>
            <div className="flex justify-center mb-10">
              <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button variant="on-dark" size="lg" onClick={handleEmail}>
                  Start a conversation <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            </div>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-5 font-body text-sm text-white/50">
              <a href="mailto:micah@prolawpc.com" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#00BFA5] rounded-md px-2 py-1">
                <Mail className="w-4 h-4 text-[#00BFA5]" /> micah@prolawpc.com
              </a>
              <a href="https://www.linkedin.com" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#00BFA5] rounded-md px-2 py-1">
                <Linkedin className="w-4 h-4 text-[#00BFA5]" /> LinkedIn
              </a>
              <a href="https://www.instagram.com" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#00BFA5] rounded-md px-2 py-1">
                <Instagram className="w-4 h-4 text-[#00BFA5]" /> Instagram
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
