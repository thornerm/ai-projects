import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import Button from '@/components/ui/Button';
import { getProjectBySlug, projects } from '@/lib/home-data';

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' }
];

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found | Micah Thorner'
    };
  }

  return {
    title: `${project.title} | Micah Thorner Legal Portfolio`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Micah Thorner`,
      description: project.description,
      type: 'website'
    }
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      <Navbar logo='Micah Thorner' links={links} ctaText='View Legal Projects' ctaHref='/#portfolio' />
      <main className='bg-[#080808] text-white min-h-screen pt-16'>
        <section className='relative overflow-hidden border-b border-white/[0.06]'>
          <img src={project.image} alt={`${project.title} legal project visual overview`} className='absolute inset-0 w-full h-full object-cover saturate-150 brightness-110 opacity-35' />
          <div className='absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-[#080808]/40' />
          <div className='relative z-10 max-w-7xl mx-auto px-8 py-24 md:py-32'>
            <Link href='/#portfolio' className='inline-flex items-center gap-2 font-body text-sm text-white/50 hover:text-white transition-colors mb-10'>
              <ArrowLeft className='w-4 h-4' /> Back to portfolio
            </Link>
            <p className='font-body text-xs uppercase tracking-[0.25em] text-[#00BFA5] mb-5'>{project.tag}</p>
            <h1 className='font-display text-[clamp(3rem,8vw,7rem)] font-black leading-[0.9] tracking-tight bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent mb-8'>{project.title}</h1>
            <p className='font-body text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed mb-10'>{project.description}</p>
            {project.liveUrl && (
              <Button asChild variant='on-dark' size='lg'>
                <a href={project.liveUrl} target='_blank' rel='noopener noreferrer'>
                  Open live project <ExternalLink className='w-5 h-5 ml-2' />
                </a>
              </Button>
            )}
          </div>
        </section>

        <section className='max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-3 gap-10'>
          <div className='lg:col-span-2 rounded-[2rem] border border-white/[0.08] bg-white/[0.03] p-8 md:p-12'>
            <p className='font-body text-xs uppercase tracking-[0.25em] text-[#00BFA5] mb-5'>Project overview</p>
            <h2 className='font-display text-4xl md:text-5xl font-black tracking-tight mb-8'>Matter Strategy</h2>
            <div className='space-y-6 font-body text-white/60 leading-relaxed'>
              <p>This highlighted project reflects Micah Thorner's focus on careful issue analysis, organized records, and client-centered legal strategy.</p>
              <p>The work emphasizes clarity: identifying the core legal question, structuring the relevant information, and translating complex obligations into practical next steps.</p>
              <p>Each project is presented as part of a broader professional portfolio built around trust, precision, and actionable counsel.</p>
            </div>
          </div>

          <aside className='rounded-[2rem] border border-white/[0.08] bg-white/[0.03] p-8 h-fit'>
            <p className='font-body text-xs uppercase tracking-[0.25em] text-[#00BFA5] mb-6'>Focus areas</p>
            <ul className='space-y-5 font-body text-sm text-white/60'>
              <li className='border-b border-white/10 pb-5'><span className='block text-white font-semibold mb-1'>Analysis</span>Clarifies facts, obligations, and risk signals.</li>
              <li className='border-b border-white/10 pb-5'><span className='block text-white font-semibold mb-1'>Strategy</span>Builds a practical path from legal issue to decision.</li>
              <li><span className='block text-white font-semibold mb-1'>Communication</span>Turns complex matters into clear client guidance.</li>
            </ul>
          </aside>
        </section>

        <section className='max-w-7xl mx-auto px-8 pb-24'>
          <div className='flex items-end justify-between gap-8 mb-10'>
            <div>
              <p className='font-body text-xs uppercase tracking-[0.25em] text-[#00BFA5] mb-4'>More highlights</p>
              <h2 className='font-display text-4xl md:text-5xl font-black tracking-tight'>Related Projects</h2>
            </div>
          </div>
          <div className='grid md:grid-cols-3 gap-px bg-white/10'>
            {relatedProjects.map((item) => (
              <Link key={item.id} href={item.url} className='group relative min-h-[260px] overflow-hidden bg-black focus:outline-none focus:ring-2 focus:ring-[#00BFA5]'>
                <img src={item.image} alt={`${item.title} related legal project preview`} className='absolute inset-0 w-full h-full object-cover saturate-150 brightness-110 group-hover:scale-105 transition-all duration-700' loading='lazy' />
                <div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent' />
                <div className='absolute inset-x-0 bottom-0 p-6'>
                  <p className='font-body text-[10px] uppercase tracking-[0.25em] text-[#00BFA5] mb-2'>{item.tag}</p>
                  <h3 className='font-display text-2xl font-bold text-white'>{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}