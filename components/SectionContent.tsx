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
    email: 'hashwanth@outlook.com',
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
                <Subheadline>Building multi-agent AI systems at MAQ Software (Microsoft Partner), Redmond</Subheadline>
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
                        <p className="text-sm text-white/50 mt-1">enterprise users on Copilot Studio</p>
                    </div>
                    <div>
                        <p className="font-mono text-4xl md:text-5xl font-bold text-white">1K+</p>
                        <p className="text-sm text-white/50 mt-1">req/min MCP server, 99.9% up</p>
                    </div>
                    <div>
                        <p className="font-mono text-4xl md:text-5xl font-bold text-white">49</p>
                        <p className="text-sm text-white/50 mt-1">PRs merged in 30+ OSS repos</p>
                    </div>
                </div>
            </OverlayText>

            {/* Experience — blue grid */}
            <OverlayText isVisible={currentSection.id === 'experience'} alignment="bottom-left">
                <p className="font-mono text-xs text-white/40 tracking-widest uppercase mb-3">Experience</p>
                <div className="space-y-3">
                    <div>
                        <p className="text-white text-xl font-medium">SDE at MAQ Software</p>
                        <p className="text-white/60 text-base">NL2SQL multi-agent on Copilot Studio and Azure AI Foundry. Owned the AI strategy.</p>
                        <p className="text-white/35 text-sm mt-0.5">2025, Redmond</p>
                    </div>
                    <div>
                        <p className="text-white/85 text-lg">SDE Intern at MAQ Software</p>
                        <p className="text-white/55 text-base">Raised report interaction 25%. Zero-downtime fiscal year transition on Azure Synapse.</p>
                        <p className="text-white/30 text-sm mt-0.5">2024, Redmond</p>
                    </div>
                    <div>
                        <p className="text-white/85 text-lg">GTA at Arizona State University</p>
                        <p className="text-white/55 text-base">Taught 200+ students CSE 578: Data Visualization. Ran AI workshops.</p>
                        <p className="text-white/30 text-sm mt-0.5">2023-2025, Tempe</p>
                    </div>
                </div>
            </OverlayText>

            {/* ASU Simulator — campus fly-over */}
            <OverlayText isVisible={currentSection.id === 'asusim'} alignment="bottom-left">
                <p className="font-mono text-[10px] text-white/30 mb-2">01</p>
                <ProjectName>ASU Simulator</ProjectName>
                <Description>
                    Rebuilt ASU Tempe as a 3D game you play in the browser. Every building from OpenStreetMap,
                    terrain from USGS, light rail on real timetables. Three.js, TypeScript, zero API calls at runtime.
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
                    Real-time deep research with 8 AI agents coordinating through LangGraph.
                    Parallel execution via Firecrawl MCP, shared state, auto-generated source citations.
                    Runs on AWS Bedrock.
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
                    Authored the agentic evaluation skill in Awesome Copilot (40K+ stars).
                    Shipped fixes into Microsoft Agent Framework (14K+ stars) for agent message handling.
                    49 PRs across CopilotKit, LanceDB, sqlglot, OpenTelemetry, MCP Python SDK.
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
                    Context engineering platform that auto-indexes docs into MCP endpoints.
                    RAG pipeline with hybrid search on AWS. Cuts agent context from 3-4K noisy tokens
                    to 500 grounded tokens.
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
                    <p className="text-white text-base font-medium">MS Computer Science, Arizona State University, 2025</p>
                    <p className="text-white/60 text-sm">BTech IT, NIT Jalandhar, 2023</p>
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
