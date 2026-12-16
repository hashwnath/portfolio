'use client';

import OverlayText, {
    Headline,
    Subheadline,
    Tagline,
    ProjectName,
    Description,
    ActionButton,
} from './OverlayText';
import { TechStackGrid } from './TechIcons';
import { SectionConfig } from '@/hooks/useScrollSequence';

interface SectionContentProps {
    currentSection: SectionConfig;
    scrollProgress: number;
}

const CONTACT = {
    email: 'hashwanth@outlook.com',
    phone: '623-498-9362',
    location: 'Bellevue, WA',
    linkedin: 'https://linkedin.com/in/sutharapuhashwanth',
    github: 'https://github.com/hashwnath',
    website: 'https://hashwanth.com',
};

const SKILLS = {
    agentAI: ['MCP', 'Copilot Studio', 'Azure AI Foundry', 'LangChain', 'LangGraph', 'RAG'],
    cloud: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'CI/CD'],
    languages: ['Python', 'C++', 'Java', 'JavaScript'],
    data: ['Azure Synapse', 'Microsoft Fabric', 'CosmosDB', 'PostgreSQL', 'MySQL'],
};

export default function SectionContent({ currentSection, scrollProgress }: SectionContentProps) {
    return (
        <>
            <OverlayText isVisible={currentSection.id === 'hero'} alignment="center" variant="hero">
                <div className="space-y-6">
                    <Headline>HASHWANTH SUTHARAPU</Headline>
                    <Subheadline>Architecting the Neural Infrastructure.</Subheadline>
                    <Tagline>Agent Infrastructure & AI | Multi-Agent Systems | MCP</Tagline>
                    <div className="flex items-center justify-center gap-2 pt-4">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/[0.06] rounded-2xl text-xs text-white/50">
                            <svg className="w-3 h-3 text-purple-400/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {CONTACT.location}
                        </span>
                    </div>
                </div>
            </OverlayText>

            <OverlayText isVisible={currentSection.id === 'about'} alignment="center" variant="about">
                <div className="space-y-6">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/20 flex items-center justify-center">
                            <span className="text-xl font-semibold text-white/80">HS</span>
                        </div>
                        <h2 className="font-display text-2xl md:text-3xl font-semibold text-white tracking-tight">About Me</h2>
                    </div>

                    <p className="text-white/50 text-sm md:text-base max-w-lg mx-auto leading-relaxed font-light">
                        SDE building AI platform infrastructure at a Microsoft partner. I own the <span className="text-purple-400/80">multi-agent solutions</span> and <span className="text-blue-400/80">MCP server</span> backbone that serves 500+ enterprise users. 49 PRs shipped across 30+ open-source codebases.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                        <div className="flex flex-col items-center gap-2 p-4 bg-white/[0.02] border border-white/[0.04] rounded-2xl">
                            <svg className="w-5 h-5 text-emerald-400/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span className="text-[10px] font-medium tracking-wider text-white/30 uppercase">Current</span>
                            <span className="text-sm text-white/70 text-center">SDE @ MAQ Software</span>
                        </div>

                        <div className="flex flex-col items-center gap-2 p-4 bg-white/[0.02] border border-white/[0.04] rounded-2xl">
                            <svg className="w-5 h-5 text-purple-400/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                            <span className="text-[10px] font-medium tracking-wider text-white/30 uppercase">Education</span>
                            <span className="text-sm text-white/70 text-center">MS CS @ ASU (3.93)</span>
                        </div>

                        <div className="flex flex-col items-center gap-2 p-4 bg-white/[0.02] border border-white/[0.04] rounded-2xl">
                            <svg className="w-5 h-5 text-amber-400/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="text-[10px] font-medium tracking-wider text-white/30 uppercase">Location</span>
                            <span className="text-sm text-white/70 text-center">{CONTACT.location}</span>
                        </div>
                    </div>

                    <div className="flex justify-center pt-2">
                        <span className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                            </span>
                            <span className="text-sm font-medium text-emerald-400/80">Open to SDE & AI/ML Opportunities</span>
                        </span>
                    </div>
                </div>
            </OverlayText>

            <OverlayText isVisible={currentSection.id === 'experience'} alignment="left" variant="experience">
                <div className="space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-teal-500/15 border border-emerald-500/20 flex items-center justify-center">
                            <svg className="w-6 h-6 text-emerald-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="font-display text-2xl font-semibold text-white tracking-tight">Experience</h2>
                        </div>
                    </div>

                    <div className="relative pl-6 border-l border-emerald-500/30">
                        <div className="absolute -left-1.5 top-0 w-3 h-3 bg-emerald-400 rounded-full ring-4 ring-emerald-500/10" />
                        <div className="mb-8">
                            <div className="flex items-center gap-2 mb-2">
                                <h3 className="text-lg font-semibold text-white">Software Development Engineer</h3>
                                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400/80 text-[10px] font-medium tracking-wider rounded-lg uppercase">Current</span>
                            </div>
                            <p className="text-purple-400/70 font-medium text-sm">MAQ Software (Microsoft Partner)</p>
                            <p className="text-white/30 text-xs tracking-wide mb-4">June 2025 - Present · Redmond, WA</p>

                            <div className="bg-white/[0.02] border border-white/[0.04] rounded-2xl p-5 space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="text-emerald-400 font-mono font-semibold text-lg w-14">500+</span>
                                    <span className="text-white/60 text-sm leading-relaxed">Enterprise users on multi-agent solutions (NL2SQL, Copilot Studio, Azure AI Foundry)</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-emerald-400 font-mono font-semibold text-lg w-14">99.9%</span>
                                    <span className="text-white/60 text-sm leading-relaxed">Uptime on production MCP Server — domain tools, caching, rate-limiting, telemetry</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-emerald-400 font-mono font-semibold text-lg w-14">10x</span>
                                    <span className="text-white/60 text-sm leading-relaxed">Reduced LLM inference cost by optimizing token pipeline from 4K to 2.5K tokens</span>
                                </div>
                            </div>
                        </div>

                        <div className="h-px bg-gradient-to-r from-white/[0.04] via-white/[0.08] to-transparent mb-6" />

                        <div className="absolute -left-1.5 bottom-0 w-3 h-3 bg-white/20 rounded-full" />
                        <div>
                            <h3 className="text-lg font-medium text-white/80">SDE Intern</h3>
                            <p className="text-purple-400/50 font-medium text-sm">MAQ Software (Microsoft Partner)</p>
                            <p className="text-white/25 text-xs tracking-wide mb-3">May 2024 - Aug 2024 · Redmond, WA</p>
                            <p className="text-sm text-white/50 leading-relaxed">
                                Zero-downtime fiscal year transition across Azure Synapse Analytics, Data Factory, and on-prem SSIS pipelines. Boosted report interaction by 25%.
                            </p>
                        </div>
                    </div>
                </div>
            </OverlayText>

            <OverlayText isVisible={currentSection.id === 'thinknet'} alignment="right" variant="project">
                <div className="space-y-5">
                    <div className="flex items-center justify-end gap-2 mb-3">
                        <span className="px-2.5 py-1 bg-purple-500/10 text-purple-400/80 text-[10px] font-medium tracking-wider rounded-lg uppercase">Featured 01/03</span>
                        <span className="px-2.5 py-1 bg-amber-500/10 text-amber-400/80 text-[10px] font-medium tracking-wider rounded-lg uppercase">Agent Infra</span>
                    </div>

                    <ProjectName>KnowledgeMCP</ProjectName>

                    <div className="py-3 flex justify-end">
                        <TechStackGrid technologies={['Python', 'AWS', 'Docker']} size="md" showLabels />
                    </div>

                    <Description>
                        Context engineering platform that auto-indexes company docs into <span className="text-amber-400/80">agent-ready MCP endpoints</span> with hybrid search, RAG pipeline, and code sample extraction. Cut agent context noise from 3-4K to <span className="text-white/70">500 grounded tokens</span>.
                    </Description>

                    <a href="https://github.com/hashwnath" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-amber-400/70 hover:text-amber-400 text-sm font-medium transition-colors">
                        <span>View Project</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </OverlayText>

            <OverlayText isVisible={currentSection.id === 'bash'} alignment="left" variant="project">
                <div className="space-y-5">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="px-2.5 py-1 bg-purple-500/10 text-purple-400/80 text-[10px] font-medium tracking-wider rounded-lg uppercase">Featured 02/03</span>
                        <span className="px-2.5 py-1 bg-lime-500/10 text-lime-400/80 text-[10px] font-medium tracking-wider rounded-lg uppercase">Multi-Agent</span>
                    </div>

                    <ProjectName>ThinkNet: Deep Researcher</ProjectName>

                    <div className="py-3">
                        <TechStackGrid technologies={['LangChain', 'AWS', 'Python']} size="md" showLabels />
                    </div>

                    <Description>
                        Real-time deep research system coordinating <span className="text-lime-400/80">8 AI agents</span> using LangGraph, AWS Bedrock, and Firecrawl MCP. Parallel execution, shared state, and automatic source citation.
                    </Description>

                    <a href="https://github.com/hashwnath" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-lime-400/70 hover:text-lime-400 text-sm font-medium transition-colors">
                        <span>View Project</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </OverlayText>

            <OverlayText isVisible={currentSection.id === 'mmtab'} alignment="right" variant="project">
                <div className="space-y-5">
                    <div className="flex items-center justify-end gap-2 mb-3">
                        <span className="px-2.5 py-1 bg-purple-500/10 text-purple-400/80 text-[10px] font-medium tracking-wider rounded-lg uppercase">Featured 03/03</span>
                        <span className="px-2.5 py-1 bg-cyan-500/10 text-cyan-400/80 text-[10px] font-medium tracking-wider rounded-lg uppercase">Open Source</span>
                    </div>

                    <ProjectName>Open Source Contributions</ProjectName>

                    <div className="py-3 flex justify-end">
                        <TechStackGrid technologies={['Python', 'Git', 'Docker']} size="md" showLabels />
                    </div>

                    <Description>
                        Shipped <span className="text-cyan-400/80">49 PRs across 30+ codebases</span> including Microsoft Agent Framework (12K+ stars), CopilotKit (36K+), LanceDB (10K+), sqlglot (9K+), OpenTelemetry, and MCP Python SDK.
                    </Description>

                    <a href="https://github.com/hashwnath" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-cyan-400/70 hover:text-cyan-400 text-sm font-medium transition-colors">
                        <span>View GitHub</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </OverlayText>

                    <OverlayText
                isVisible={currentSection.id === 'skills'}
                alignment="center"
                variant="skills"
            >
                <div className="space-y-6">
                    <Headline className="text-3xl md:text-4xl mb-8">Skills</Headline>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                        <div className="p-5 bg-white/[0.02] border border-white/[0.04] rounded-2xl">
                            <p className="text-[10px] font-medium tracking-widest text-amber-400/70 uppercase mb-4">Agent AI & Platforms</p>
                            <TechStackGrid technologies={SKILLS.agentAI} size="sm" showLabels />
                        </div>

                        <div className="p-5 bg-white/[0.02] border border-white/[0.04] rounded-2xl">
                            <p className="text-[10px] font-medium tracking-widest text-emerald-400/70 uppercase mb-4">Cloud & Infrastructure</p>
                            <TechStackGrid technologies={SKILLS.cloud} size="sm" showLabels />
                        </div>

                        <div className="p-5 bg-white/[0.02] border border-white/[0.04] rounded-2xl">
                            <p className="text-[10px] font-medium tracking-widest text-purple-400/70 uppercase mb-4">Languages</p>
                            <TechStackGrid technologies={SKILLS.languages} size="sm" showLabels />
                        </div>

                        <div className="p-5 bg-white/[0.02] border border-white/[0.04] rounded-2xl">
                            <p className="text-[10px] font-medium tracking-widest text-blue-400/70 uppercase mb-4">Data & Databases</p>
                            <TechStackGrid technologies={SKILLS.data} size="sm" showLabels />
                        </div>
                    </div>
                </div>
            </OverlayText>

            <OverlayText
                isVisible={currentSection.id === 'education'}
                alignment="center"
                variant="education"
            >
                <div className="space-y-6">
                    <div className="flex flex-col items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500/15 to-pink-500/15 border border-rose-500/20 flex items-center justify-center">
                            <svg className="w-6 h-6 text-rose-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                        </div>
                        <h2 className="font-display text-2xl font-semibold text-white tracking-tight">Education</h2>
                    </div>

                    {/* Education Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-6 bg-gradient-to-br from-purple-500/[0.06] to-transparent border border-purple-500/10 rounded-2xl text-left">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-2xl font-semibold text-emerald-400">3.93</span>
                                <span className="text-white/30 text-sm">GPA</span>
                            </div>
                            <h3 className="text-lg font-semibold text-white">MS Computer Science</h3>
                            <p className="text-purple-400/70 font-medium text-sm">Arizona State University</p>
                            <p className="text-white/25 text-xs tracking-wide mt-2">May 2025 • Tempe, AZ</p>
                        </div>

                        <div className="p-6 bg-gradient-to-br from-amber-500/[0.06] to-transparent border border-amber-500/10 rounded-2xl text-left">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-xl font-semibold text-amber-400">BTech</span>
                            </div>
                            <h3 className="text-lg font-semibold text-white">Information Technology</h3>
                            <p className="text-amber-400/70 font-medium text-sm">NIT Jalandhar</p>
                            <p className="text-white/25 text-xs tracking-wide mt-2">May 2023 • India</p>
                        </div>
                    </div>

                    {/* Teaching */}
                    <div className="p-4 bg-white/[0.02] border border-white/[0.04] rounded-2xl text-center">
                        <p className="text-sm text-white/50">
                            <span className="text-white/70">GTA for CSE 578</span> — mentored 200+ students in Data Visualization at ASU
                        </p>
                    </div>

                    {/* Certifications */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-4 bg-gradient-to-br from-blue-500/[0.04] to-transparent border border-blue-500/10 rounded-2xl text-left">
                            <p className="text-[10px] font-medium tracking-wider text-blue-400/60 uppercase mb-1">Certification</p>
                            <p className="text-sm text-white/70 font-medium">Microsoft AI Solutions Architect</p>
                            <p className="text-xs text-white/30 mt-1">AI-102</p>
                        </div>
                        <div className="p-4 bg-gradient-to-br from-purple-500/[0.04] to-transparent border border-purple-500/10 rounded-2xl text-left">
                            <p className="text-[10px] font-medium tracking-wider text-purple-400/60 uppercase mb-1">Certification</p>
                            <p className="text-sm text-white/70 font-medium">GitHub Agentic AI Developer</p>
                            <p className="text-xs text-white/30 mt-1">GH-600</p>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="pt-6 mt-4 border-t border-white/[0.04]">
                        <h3 className="font-display text-xl md:text-2xl font-semibold text-white text-center mb-2">
                            Let's Build Something Amazing
                        </h3>
                        <p className="text-white/40 text-sm text-center mb-6">
                            Open to SDE & AI/ML opportunities — let's connect
                        </p>

                        {/* Contact Grid */}
                        <div className="grid grid-cols-3 gap-3 mb-5">
                            <a href={`mailto:${CONTACT.email}`} className="group flex flex-col items-center gap-2 p-4 bg-white/[0.02] border border-white/[0.04] rounded-2xl hover:bg-purple-500/5 hover:border-purple-500/15 transition-all duration-300">
                                <svg className="w-5 h-5 text-purple-400/70 group-hover:text-purple-400 group-hover:scale-110 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <span className="text-xs text-white/40 group-hover:text-white/60 transition-colors">Email</span>
                            </a>
                            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-2 p-4 bg-white/[0.02] border border-white/[0.04] rounded-2xl hover:bg-blue-500/5 hover:border-blue-500/15 transition-all duration-300">
                                <svg className="w-5 h-5 text-blue-400/70 group-hover:text-blue-400 group-hover:scale-110 transition-all" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                                <span className="text-xs text-white/40 group-hover:text-white/60 transition-colors">LinkedIn</span>
                            </a>
                            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center gap-2 p-4 bg-white/[0.02] border border-white/[0.04] rounded-2xl hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300">
                                <svg className="w-5 h-5 text-white/50 group-hover:text-white/80 group-hover:scale-110 transition-all" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                                <span className="text-xs text-white/40 group-hover:text-white/60 transition-colors">GitHub</span>
                            </a>
                        </div>

                        {/* Primary CTA */}
                        <div className="flex justify-center">
                            <ActionButton href={`mailto:${CONTACT.email}`} primary>
                                Start a Conversation
                            </ActionButton>
                        </div>
                    </div>
                </div>
            </OverlayText>
        </>
    );
}
