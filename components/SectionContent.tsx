'use client';

import OverlayText, {
    Headline,
    Subheadline,
    ProjectName,
    Description,
    ActionButton,
    GitHubIcon,
    LinkedInIcon,
    EmailIcon,
} from './OverlayText';
import { SectionConfig } from '@/hooks/useScrollSequence';

interface SectionContentProps {
    currentSection: SectionConfig;
}

const LINKS = {
    email: 'hsuthara@asu.edu',
    linkedin: 'https://linkedin.com/in/sutharapuhashwanth',
    github: 'https://github.com/hashwnath',
    resume: '/Hashwanth_Sutharapu_Resume.pdf',
    asusim: 'https://hashwnath.github.io/asu-simulator/',
    asusimRepo: 'https://github.com/hashwnath/asu-simulator',
    thinknetRepo: 'https://github.com/hashwnath/thinknet',
    knowledgemcpRepo: 'https://github.com/hashwnath/KnowledgeMCP',
};

export default function SectionContent({ currentSection }: SectionContentProps) {
    return (
        <>
            {/* Hero — server room */}
            <OverlayText isVisible={currentSection.id === 'hero'} alignment="bottom-left">
                <Headline>Hashwanth Sutharapu</Headline>
                <Subheadline>Software engineer, AI agents &amp; infrastructure. Currently at MAQ Software, Redmond.</Subheadline>
                <div className="flex items-center gap-4 mt-4">
                    <ActionButton href={LINKS.resume} primary>Resume</ActionButton>
                    <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors"><GitHubIcon /></a>
                    <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors"><LinkedInIcon /></a>
                    <a href={`mailto:${LINKS.email}`} className="text-white/50 hover:text-white transition-colors"><EmailIcon /></a>
                </div>
            </OverlayText>

            {/* About — avatar */}
            <OverlayText isVisible={currentSection.id === 'about'} alignment="bottom-left">
                <div className="flex flex-wrap gap-8 md:gap-10 items-end">
                    <div>
                        <p className="font-mono text-4xl md:text-5xl font-bold text-white">500+</p>
                        <p className="text-sm text-white/50 mt-1">enterprise users served daily</p>
                    </div>
                    <div>
                        <p className="font-mono text-4xl md:text-5xl font-bold text-white">99.9%</p>
                        <p className="text-sm text-white/50 mt-1">uptime on production MCP infra</p>
                    </div>
                    <div>
                        <p className="font-mono text-4xl md:text-5xl font-bold text-white">49</p>
                        <p className="text-sm text-white/50 mt-1">PRs merged into top OSS projects</p>
                    </div>
                </div>
            </OverlayText>

            {/* Experience — blue grid */}
            <OverlayText isVisible={currentSection.id === 'experience'} alignment="bottom-left">
                <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-3">Experience</p>
                <div className="space-y-4">
                    <div>
                        <div className="flex items-baseline gap-3">
                            <p className="text-white text-xl font-medium">MAQ Software</p>
                            <p className="text-white/30 text-xs font-mono uppercase tracking-wider">Microsoft Partner · Redmond · 2025</p>
                        </div>
                        <div className="space-y-1 mt-2 text-white/65 text-sm">
                            <p>Cut analyst cognitive load <span className="text-white font-semibold">25%</span> with AI agents serving <span className="text-white font-semibold">500+ enterprise users</span></p>
                            <p>Built the MCP server behind it all — <span className="text-white font-semibold">1K+ req/min</span>, three teams, zero downtime</p>
                            <p>Shrunk LLM costs by optimizing inference from <span className="text-white font-semibold">4000 → 2500 tokens</span> at 10x load</p>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-baseline gap-3">
                            <p className="text-white/85 text-lg">MAQ Software</p>
                            <p className="text-white/25 text-xs font-mono uppercase tracking-wider">Intern · Redmond · 2024</p>
                        </div>
                        <p className="text-white/55 text-sm mt-1.5">Drove <span className="text-white/80 font-semibold">+25% report engagement</span> with zero-downtime data pipeline migration</p>
                    </div>
                    <div>
                        <div className="flex items-baseline gap-3">
                            <p className="text-white/85 text-lg">Arizona State University</p>
                            <p className="text-white/25 text-xs font-mono uppercase tracking-wider">GTA · Tempe · 2023-25</p>
                        </div>
                        <p className="text-white/55 text-sm mt-1.5">Taught <span className="text-white/80 font-semibold">200+ students</span> data visualization · mentored <span className="text-white/80 font-semibold">50+</span> through AI workshops to shipped POCs</p>
                    </div>
                </div>
            </OverlayText>

            {/* ASU Simulator — campus fly-over */}
            <OverlayText isVisible={currentSection.id === 'asusim'} alignment="bottom-left">
                <p className="font-mono text-[10px] text-white/30 mb-2">01</p>
                <ProjectName>ASU Simulator</ProjectName>
                <Description>
                    Turned public geo data into a playable 3D campus — runs entirely in the browser,
                    no backend. Loads in under 434 KB on phone, CI-enforced.
                </Description>
                <p className="text-xs text-white/35 mt-1">TypeScript · three.js · OpenStreetMap · USGS · GTFS</p>
                <div className="flex gap-3 mt-3">
                    <ActionButton href={LINKS.asusim} primary>Play it</ActionButton>
                    <ActionButton href={LINKS.asusimRepo}>GitHub</ActionButton>
                </div>
            </OverlayText>

            {/* ThinkNet — robots coordinating */}
            <OverlayText isVisible={currentSection.id === 'thinknet'} alignment="bottom-left">
                <p className="font-mono text-[10px] text-white/30 mb-2">02</p>
                <ProjectName>ThinkNet</ProjectName>
                <Description>
                    Deep research that would take a human hours, done in minutes.
                    8 agents crawl, synthesize, and cite sources in parallel.
                </Description>
                <p className="text-xs text-white/35 mt-1">LangGraph · AWS Bedrock · Firecrawl MCP</p>
                <div className="mt-3">
                    <ActionButton href={LINKS.thinknetRepo}>GitHub</ActionButton>
                </div>
            </OverlayText>

            {/* OSS — CRT smash */}
            <OverlayText isVisible={currentSection.id === 'bash'} alignment="bottom-left">
                <p className="font-mono text-[10px] text-white/30 mb-2">03</p>
                <ProjectName>Open Source</ProjectName>
                <Description>
                    49 PRs merged into 30+ repos people actually use.
                    Wrote the agentic eval skill for Awesome Copilot (40K+ stars).
                    Fixed agent message handling in Microsoft Agent Framework (14K+ stars).
                </Description>
                <p className="text-xs text-white/35 mt-1">CopilotKit · LanceDB · sqlglot · OpenTelemetry · MCP SDK</p>
                <div className="mt-3">
                    <ActionButton href={LINKS.github}>View PRs</ActionButton>
                </div>
            </OverlayText>

            {/* KnowledgeMCP — server room */}
            <OverlayText isVisible={currentSection.id === 'mmtab'} alignment="bottom-left">
                <p className="font-mono text-[10px] text-white/30 mb-2">04</p>
                <ProjectName>KnowledgeMCP</ProjectName>
                <Description>
                    AI agents hallucinate when context is noisy. This fixes that.
                    Cuts agent input from 3-4K tokens to 500 grounded ones.
                </Description>
                <p className="text-xs text-white/35 mt-1">MCP · RAG · Hybrid Search · AWS</p>
                <div className="mt-3">
                    <ActionButton href={LINKS.knowledgemcpRepo}>GitHub</ActionButton>
                </div>
            </OverlayText>

            {/* Skills — vault */}
            <OverlayText isVisible={currentSection.id === 'skills'} alignment="bottom-left">
                <p className="font-mono text-xs text-white/40 tracking-wider uppercase mb-2">Certifications (2026)</p>
                <div className="flex flex-wrap gap-3 mb-5">
                    <span className="border border-white/30 bg-white/5 px-4 py-1.5 rounded-full text-sm text-white/80 font-medium">Microsoft AI Solutions Architect · AB-100</span>
                    <span className="border border-white/30 bg-white/5 px-4 py-1.5 rounded-full text-sm text-white/80 font-medium">GitHub Agentic AI Developer · GH-600</span>
                </div>
                <div className="grid grid-cols-2 gap-x-10 gap-y-3">
                    <div>
                        <p className="font-mono text-xs text-white/40 tracking-wider uppercase mb-1">AI &amp; Agents</p>
                        <p className="text-white/70 text-sm">MCP, Copilot Studio, Azure AI Foundry, LangChain, LangGraph, RAG</p>
                    </div>
                    <div>
                        <p className="font-mono text-xs text-white/40 tracking-wider uppercase mb-1">Infrastructure</p>
                        <p className="text-white/70 text-sm">AWS, Azure, Docker, Kubernetes, CI/CD</p>
                    </div>
                    <div>
                        <p className="font-mono text-xs text-white/40 tracking-wider uppercase mb-1">Languages</p>
                        <p className="text-white/70 text-sm">Python, C++, Java, JavaScript, TypeScript</p>
                    </div>
                    <div>
                        <p className="font-mono text-xs text-white/40 tracking-wider uppercase mb-1">Data</p>
                        <p className="text-white/70 text-sm">Azure Synapse, Microsoft Fabric, CosmosDB, PostgreSQL</p>
                    </div>
                </div>
            </OverlayText>

            {/* Education + Contact — ASU desert */}
            <OverlayText isVisible={currentSection.id === 'education'} alignment="bottom-center">
                <div className="space-y-3">
                    <div className="flex justify-center items-baseline gap-6">
                        <div className="text-center">
                            <p className="font-mono text-3xl font-bold text-white">3.93</p>
                            <p className="text-xs text-white/40 mt-0.5">GPA / 4.0</p>
                        </div>
                        <div className="text-center">
                            <p className="text-white text-sm font-medium">MS Computer Science</p>
                            <p className="text-white/40 text-xs">Arizona State University, 2025</p>
                        </div>
                        <div className="text-center">
                            <p className="text-white/70 text-sm">BTech Information Technology</p>
                            <p className="text-white/30 text-xs">NIT Jalandhar, 2023</p>
                        </div>
                    </div>
                    <div className="flex justify-center items-center gap-4 pt-2">
                        <ActionButton href={LINKS.resume} primary>Download Resume</ActionButton>
                        <ActionButton href={`mailto:${LINKS.email}`}>hsuthara@asu.edu</ActionButton>
                    </div>
                    <div className="flex justify-center gap-4 pt-1">
                        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" title="LinkedIn"><LinkedInIcon /></a>
                        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" title="GitHub"><GitHubIcon /></a>
                    </div>
                </div>
            </OverlayText>
        </>
    );
}
