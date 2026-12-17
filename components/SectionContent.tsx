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
                <Subheadline>SDE building multi-agent AI systems at MAQ Software (Microsoft Partner), Redmond WA</Subheadline>
                <div className="flex gap-3 mt-4">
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
                        <p className="text-sm text-white/50 mt-1">enterprise users, 25% less cognitive load</p>
                    </div>
                    <div>
                        <p className="font-mono text-4xl md:text-5xl font-bold text-white">1K+</p>
                        <p className="text-sm text-white/50 mt-1">req/min MCP server, 99.9% uptime</p>
                    </div>
                    <div>
                        <p className="font-mono text-4xl md:text-5xl font-bold text-white">49</p>
                        <p className="text-sm text-white/50 mt-1">PRs across 30+ repos (40K+ star projects)</p>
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
                            <p className="text-white/30 text-sm">2025, Redmond</p>
                        </div>
                        <p className="text-white/40 text-xs font-mono uppercase tracking-wider mb-1.5">Software Development Engineer</p>
                        <div className="space-y-1 text-white/65 text-sm">
                            <p><span className="text-white font-medium">500+ users</span> on multi-agent NL2SQL, cognitive load down 25%</p>
                            <p><span className="text-white font-medium">1K+ req/min</span> MCP Server, 99.9% uptime, 3+ teams onboarded</p>
                            <p><span className="text-white font-medium">4000 → 2500 tokens</span> LLM inference optimized under 10x load</p>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-baseline gap-3">
                            <p className="text-white/85 text-lg">MAQ Software</p>
                            <p className="text-white/25 text-sm">2024, Redmond</p>
                        </div>
                        <p className="text-white/35 text-xs font-mono uppercase tracking-wider mb-1.5">SDE Intern</p>
                        <p className="text-white/55 text-sm"><span className="text-white/80 font-medium">+25% report interaction</span> · zero-downtime fiscal year transition on Azure Synapse</p>
                    </div>
                    <div>
                        <div className="flex items-baseline gap-3">
                            <p className="text-white/85 text-lg">Arizona State University</p>
                            <p className="text-white/25 text-sm">2023-2025, Tempe</p>
                        </div>
                        <p className="text-white/35 text-xs font-mono uppercase tracking-wider mb-1.5">Graduate Teaching Assistant</p>
                        <p className="text-white/55 text-sm"><span className="text-white/80 font-medium">200+ students</span> CSE 578: Data Visualization · <span className="text-white/80 font-medium">50+ students</span> shipped POC builds at AI workshops</p>
                    </div>
                </div>
            </OverlayText>

            {/* ASU Simulator — campus fly-over */}
            <OverlayText isVisible={currentSection.id === 'asusim'} alignment="bottom-left">
                <p className="font-mono text-[10px] text-white/30 mb-2">01</p>
                <ProjectName>ASU Simulator</ProjectName>
                <Description>
                    Walkable 3D campus from OpenStreetMap + USGS + GTFS, baked at build time.
                    434 KB critical path on phone. Playwright tests + load budgets in CI.
                </Description>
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
                    8 AI agents coordinating in real time via LangGraph + AWS Bedrock.
                    Parallel web crawling through Firecrawl MCP, auto-cited sources.
                </Description>
                <div className="mt-3">
                    <ActionButton href={LINKS.thinknetRepo}>GitHub</ActionButton>
                </div>
            </OverlayText>

            {/* OSS — CRT smash */}
            <OverlayText isVisible={currentSection.id === 'bash'} alignment="bottom-left">
                <p className="font-mono text-[10px] text-white/30 mb-2">03</p>
                <ProjectName>Open Source</ProjectName>
                <Description>
                    Agentic eval skill in GitHub's Awesome Copilot (40K+ stars).
                    Fixes in Microsoft Agent Framework (14K+ stars).
                    49 PRs across 30+ repos: CopilotKit, LanceDB, sqlglot, OpenTelemetry, MCP SDK.
                </Description>
                <div className="mt-3">
                    <ActionButton href={LINKS.github}>View PRs</ActionButton>
                </div>
            </OverlayText>

            {/* KnowledgeMCP — server room */}
            <OverlayText isVisible={currentSection.id === 'mmtab'} alignment="bottom-left">
                <p className="font-mono text-[10px] text-white/30 mb-2">04</p>
                <ProjectName>KnowledgeMCP</ProjectName>
                <Description>
                    Auto-indexes docs into agent-ready MCP endpoints. Hybrid search + RAG on AWS.
                    3-4K noisy tokens → 500 grounded tokens.
                </Description>
                <div className="mt-3">
                    <ActionButton href={LINKS.knowledgemcpRepo}>GitHub</ActionButton>
                </div>
            </OverlayText>

            {/* Skills — vault */}
            <OverlayText isVisible={currentSection.id === 'skills'} alignment="bottom-left">
                <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-4">Skills</p>
                <div className="grid grid-cols-2 gap-x-10 gap-y-3">
                    <div>
                        <p className="font-mono text-xs text-white/60 tracking-wider uppercase mb-1">AI</p>
                        <p className="text-white/80 text-base">MCP, Copilot Studio, Azure AI Foundry, LangChain, LangGraph, RAG</p>
                    </div>
                    <div>
                        <p className="font-mono text-xs text-white/60 tracking-wider uppercase mb-1">Infrastructure</p>
                        <p className="text-white/80 text-base">AWS, Azure, Docker, Kubernetes, CI/CD</p>
                    </div>
                    <div>
                        <p className="font-mono text-xs text-white/60 tracking-wider uppercase mb-1">Languages</p>
                        <p className="text-white/80 text-base">Python, C++, Java, JavaScript, TypeScript</p>
                    </div>
                    <div>
                        <p className="font-mono text-xs text-white/60 tracking-wider uppercase mb-1">Data</p>
                        <p className="text-white/80 text-base">Azure Synapse, Microsoft Fabric, CosmosDB, PostgreSQL</p>
                    </div>
                </div>
                <p className="font-mono text-xs text-white/60 tracking-wider uppercase mt-5 mb-2">Certifications</p>
                <div className="flex flex-wrap gap-3 text-sm text-white/50">
                    <span className="border border-white/20 px-4 py-1.5 rounded-full">Microsoft AI Solutions Architect</span>
                    <span className="border border-white/20 px-4 py-1.5 rounded-full">GitHub Agentic AI Developer</span>
                </div>
            </OverlayText>

            {/* Education + Contact — ASU desert */}
            <OverlayText isVisible={currentSection.id === 'education'} alignment="bottom-center">
                <div className="space-y-2">
                    <p className="text-white text-base font-medium">MS Computer Science, Arizona State University, 2025 (3.93/4)</p>
                    <p className="text-white/60 text-sm">BTech Information Technology, NIT Jalandhar, 2023</p>
                    <div className="flex justify-center gap-4 pt-3">
                        <a href={`mailto:${LINKS.email}`} className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" title="Email"><EmailIcon /></a>
                        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" title="LinkedIn"><LinkedInIcon /></a>
                        <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" title="GitHub"><GitHubIcon /></a>
                    </div>
                </div>
            </OverlayText>
        </>
    );
}
