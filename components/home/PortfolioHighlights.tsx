'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projects, type Project } from '@/lib/home-data';

function ProjectCardContent({ project }: { project: Project }) {
  return (
    <>
      <img src={project.image} alt={`${project.title} vibrant tech-forward legal project preview`} className='w-full h-full object-cover saturate-150 brightness-110 group-hover:scale-105 transition-all duration-700' loading='lazy' />
      <div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-90' />
      <div className='absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
        <ExternalLink className='w-4 h-4' />
      </div>
      <div className='absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300'>
        <p className='font-body text-[10px] uppercase tracking-[0.25em] text-[#00BFA5] mb-2'>{project.tag}</p>
        <h3 className='font-display text-2xl font-bold text-white mb-2'>{project.title}</h3>
        <p className='font-body text-sm text-white/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>{project.description}</p>
        <span className='mt-4 inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.18em] text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
          View project <ExternalLink className='w-3.5 h-3.5' />
        </span>
      </div>
    </>
  );
}

export default function PortfolioHighlights() {
  return (
    <section id='portfolio' className='bg-[#0d0d0d] text-white py-24'>
      <div className='max-w-7xl mx-auto px-8'>
        <div className='flex items-end justify-between gap-8 mb-16'>
          <div>
            <p className='font-body text-xs uppercase tracking-[0.25em] text-[#00BFA5] mb-4'>Selected matters</p>
            <h2 className='font-display text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-none tracking-tight text-white'>Legal Project Highlights</h2>
          </div>
          <p className='hidden md:block font-body text-sm text-white/40 max-w-xs'></p>
        </div>
        <motion.div
          className='grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 auto-rows-[260px]'
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {projects.map((project) => (
            <motion.a
              key={project.id}
              href={project.url}
              aria-label={`View ${project.title} project`}
              className={project.tall ? 'row-span-2 relative overflow-hidden bg-black text-left group focus:outline-none focus:ring-2 focus:ring-[#00BFA5]' : 'relative overflow-hidden bg-black text-left group focus:outline-none focus:ring-2 focus:ring-[#00BFA5]'}
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
            >
              <ProjectCardContent project={project} />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
