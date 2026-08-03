export interface Project {
  id: number;
  slug: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  url: string;
  liveUrl?: string;
  tall?: boolean;
}

const vibrantTechWorkspace = 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3w4MjIzNjV8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlfGVufDB8MHx8fDE3ODI5MTc4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1200&h=800';
const modernBusinessTechnology = 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&ixid=M3w4MjIzNjV8MXwxfHNlYXJjaHwxfHxidXNpbmVzc3xlbnwwfDB8fHwxNzgyOTE3ODkyfDA&ixlib=rb-4.1.0&q=80&w=1200&h=800';

export const projectImages = [
  vibrantTechWorkspace,
  modernBusinessTechnology,
  vibrantTechWorkspace,
  modernBusinessTechnology,
  vibrantTechWorkspace,
  modernBusinessTechnology
];

export const projects: Project[] = [
  { id: 1, slug: 'contract-intelligence', title: 'Contract Intelligence', tag: 'TRANSACTIONS', description: 'Structured review workflows for high-volume vendor and commercial agreements.', image: projectImages[0], url: '/projects/contract-intelligence', tall: true },
  { id: 2, slug: 'regulatory-risk-matrix', title: 'Regulatory Risk Matrix', tag: 'COMPLIANCE', description: 'A practical compliance framework mapping obligations, exposure, and remediation steps.', image: projectImages[1], url: '/projects/regulatory-risk-matrix' },
  { id: 3, slug: 'litigation-timeline', title: 'Litigation Timeline', tag: 'DISPUTES', description: 'Chronology and evidence organization for complex commercial litigation strategy.', image: projectImages[2], url: '/projects/litigation-timeline' },
  { id: 4, slug: 'client-intake-system', title: 'Client Intake System', tag: 'CLIENT SERVICE', description: 'Confidential intake process designed to clarify facts, priorities, and next actions.', image: projectImages[3], url: '/projects/client-intake-system', tall: true },
  { id: 5, slug: 'due-diligence-review', title: 'Due Diligence Review', tag: 'CORPORATE', description: 'Document analysis and issue spotting for acquisition readiness and risk disclosure.', image: projectImages[4], url: '/projects/due-diligence-review' },
  { id: 6, slug: 'policy-compliance-brief', title: 'Policy Compliance Brief', tag: 'ADVISORY', description: 'Plain-language guidance translating legal requirements into operational policies.', image: projectImages[1], url: '/projects/policy-compliance-brief' },
  { id: 7, slug: 'providentia', title: 'Providentia', tag: 'LEGAL TECH', description: 'A focused web project for Providentia, presenting strategic insight, risk awareness, and professional decision support.', image: projectImages[5], url: '/projects/providentia', liveUrl: 'https://providentia-ctqkpxnn.manus.space/' }
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
