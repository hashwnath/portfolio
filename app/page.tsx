import Nav from '@/components/Nav';
import Link from 'next/link';

const LINKS = {
  email: 'hi@hashwanth.com',
  linkedin: 'https://linkedin.com/in/sutharapuhashwanth',
  github: 'https://github.com/hashwnath',
  resume: '/Hashwanth_Sutharapu_Resume.pdf',
  booking: 'https://cal.com/hashwanth', // NEEDS HASHWANTH: set up cal.com account
  asusim: 'https://hashwnath.github.io/asu-simulator/',
  asusimRepo: 'https://github.com/hashwnath/asu-simulator',
  thinknetRepo: 'https://github.com/hashwnath/thinknet',
  knowledgemcpRepo: 'https://github.com/hashwnath/KnowledgeMCP',
  mergedPRs:
    'https://github.com/search?q=author%3Ahashwnath+is%3Apr+is%3Amerged&type=pullrequests',
};

/* ------------------------------------------------------------------ */
/*  Icon helpers                                                       */
/* ------------------------------------------------------------------ */

function GitHubIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function EmailIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function CalendarIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  );
}

function ArrowUpRightIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />

      <main id="main">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section
          id="hero"
          className="flex flex-col justify-center px-6 md:px-12 pt-28 pb-20 md:pt-36 md:pb-28"
        >
          <div className="max-w-4xl mx-auto w-full">
            <div className="flex items-start gap-6 mb-6">
              <div className="flex-1">
                <p className="text-sm text-white/40 font-mono mb-4">
                  Now: Building multi-agent eval systems. Open to SDE, forward deployed, and applied AI roles in AI infra and agents.
                </p>
                <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white">
                  Hashwanth Sutharapu
                </h1>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/headshot.jpg"
                alt="Hashwanth Sutharapu, software engineer"
                className="w-20 h-20 md:w-28 md:h-28 rounded-full object-cover border-2 border-white/10 shrink-0 mt-2"
              />
            </div>
            <p className="text-lg md:text-xl text-white/70 max-w-xl mb-8">
              Software engineer building AI agents and infrastructure at MAQ Software, Redmond.
            </p>

            {/* Stats strip */}
            <div className="flex flex-wrap gap-8 md:gap-12 mb-10">
              <div>
                <p className="font-mono text-3xl md:text-4xl font-bold text-white">500+</p>
                <p className="text-sm text-white/40 mt-1">enterprise users served</p>
              </div>
              <div>
                <p className="font-mono text-3xl md:text-4xl font-bold text-white">49</p>
                <p className="text-sm text-white/40 mt-1">PRs merged into OSS</p>
              </div>
              <div>
                <p className="font-mono text-3xl md:text-4xl font-bold text-white">3.93</p>
                <p className="text-sm text-white/40 mt-1">GPA, MS CS at ASU</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={LINKS.resume}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-white text-black hover:bg-white/90 transition-colors"
              >
                Resume
              </a>
              <a
                href={LINKS.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Book a 15-minute call"
              >
                <CalendarIcon className="w-4 h-4" />
                Book 15 min
              </a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors" aria-label="GitHub profile">
                <GitHubIcon />
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors" aria-label="LinkedIn profile">
                <LinkedInIcon />
              </a>
              <a href={`mailto:${LINKS.email}`} className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors" aria-label="Send email">
                <EmailIcon />
              </a>
            </div>
          </div>
        </section>

        {/* ── Experience ───────────────────────────────────────── */}
        <section id="experience" className="py-20 md:py-28 px-6 md:px-12 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl text-white mb-12">Experience</h2>

            <div className="space-y-10">
              {/* MAQ Software - SDE */}
              <article>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                  <h3 className="text-xl font-medium text-white">MAQ Software</h3>
                  <p className="text-xs font-mono text-white/50 tracking-wider uppercase">
                    SDE &middot; Microsoft Partner &middot; Redmond &middot; 2025
                  </p>
                </div>
                <ul className="space-y-2 text-white/65 text-[15px] leading-relaxed">
                  <li>
                    Cut analyst cognitive load <span className="text-white font-semibold">25%</span> with
                    AI agents serving <span className="text-white font-semibold">500+ enterprise users</span> daily
                    {' '}(<a href="/writing/knowledgemcp-tokens" className="text-white/70 underline decoration-white/30 hover:decoration-white/60 transition-colors">how</a>)
                  </li>
                  <li>
                    Built the{' '}
                    <a href={LINKS.knowledgemcpRepo} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 hover:decoration-white/60 transition-colors">MCP server</a>{' '}
                    behind it: <span className="text-white font-semibold">1K+ req/min</span>,
                    three teams, <span className="text-white font-semibold">99.9% uptime</span>
                  </li>
                  <li>
                    Optimized per-request LLM payload from <span className="text-white font-semibold">4,000 to 2,500 tokens</span> under
                    10x load via query intent routing
                    {' '}(<a href="/writing/mcp-server-scale" className="text-white/70 underline decoration-white/30 hover:decoration-white/60 transition-colors">write-up</a>)
                  </li>
                </ul>
              </article>

              {/* MAQ Software - Intern */}
              <article>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                  <h3 className="text-lg font-medium text-white/80">MAQ Software</h3>
                  <p className="text-xs font-mono text-white/50 tracking-wider uppercase">
                    Intern &middot; Redmond &middot; 2024
                  </p>
                </div>
                <p className="text-white/55 text-[15px]">
                  Drove <span className="text-white/80 font-semibold">+25% report engagement</span> across
                  200+ Power BI dashboards with zero-downtime data pipeline migration
                </p>
              </article>

              {/* ASU - GTA */}
              <article>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                  <h3 className="text-lg font-medium text-white/80">Arizona State University</h3>
                  <p className="text-xs font-mono text-white/50 tracking-wider uppercase">
                    GTA &middot; Tempe &middot; 2023-2025
                  </p>
                </div>
                <p className="text-white/55 text-[15px]">
                  Taught <span className="text-white/80 font-semibold">200+ students</span> data visualization,
                  mentored <span className="text-white/80 font-semibold">50+</span> through AI workshops to shipped POCs
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── Projects ─────────────────────────────────────────── */}
        <section id="projects" className="py-20 md:py-28 px-6 md:px-12 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl text-white mb-12">Projects</h2>

            <div className="space-y-8">
              {/* ASU Simulator */}
              <article className="border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-xl font-medium text-white">ASU Simulator</h3>
                  <div className="flex gap-2 shrink-0">
                    <a href={LINKS.asusim} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-white/50 hover:text-white border border-white/15 px-3 py-1.5 rounded-full hover:border-white/30 transition-colors" aria-label="Play ASU Simulator live demo">
                      Play it <ArrowUpRightIcon className="w-3 h-3 inline ml-1" />
                    </a>
                    <a href={LINKS.asusimRepo} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-white/50 hover:text-white border border-white/15 px-3 py-1.5 rounded-full hover:border-white/30 transition-colors" aria-label="ASU Simulator GitHub repository">
                      Code
                    </a>
                  </div>
                </div>
                <p className="text-white/60 text-[15px] leading-relaxed mb-2">
                  <span className="text-white/80 font-medium">Problem:</span> ASU had no interactive campus map. Google Maps doesn't show building context or bus routes in 3D.
                </p>
                <p className="text-white/60 text-[15px] leading-relaxed mb-2">
                  <span className="text-white/80 font-medium">Decision:</span> Used public geo data (OpenStreetMap + USGS elevations + GTFS transit) instead of commercial APIs. All processing client-side, no backend.
                </p>
                <p className="text-white/60 text-[15px] leading-relaxed mb-3">
                  <span className="text-white/80 font-medium">Result:</span> Playable 3D campus that loads in <span className="text-white font-semibold">under 434 KB</span> on mobile. CI enforces the size budget.
                </p>
                <p className="text-xs text-white/50">TypeScript, three.js, OpenStreetMap, USGS, GTFS</p>
              </article>

              {/* KnowledgeMCP */}
              <article className="border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-xl font-medium text-white">KnowledgeMCP</h3>
                  <a href={LINKS.knowledgemcpRepo} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-white/50 hover:text-white border border-white/15 px-3 py-1.5 rounded-full hover:border-white/30 transition-colors shrink-0" aria-label="KnowledgeMCP GitHub repository">
                    Code
                  </a>
                </div>
                <p className="text-white/60 text-[15px] leading-relaxed mb-2">
                  <span className="text-white/80 font-medium">Problem:</span> AI agents hallucinate when fed noisy context. Standard RAG retrieves loosely-related chunks and dumps them all into the prompt.
                </p>
                <p className="text-white/60 text-[15px] leading-relaxed mb-2">
                  <span className="text-white/80 font-medium">Decision:</span> Hybrid search (keyword + vector) with an aggressive relevance filter. 50ms of scoring saves thousands of wasted inference tokens. MCP protocol for clean tool integration.
                </p>
                <p className="text-white/60 text-[15px] leading-relaxed mb-3">
                  <span className="text-white/80 font-medium">Result:</span> Cuts agent input from <span className="text-white font-semibold">3,400 tokens to 500</span> grounded ones. Deployed on AWS, serving production agents.
                </p>
                <p className="text-xs text-white/50">MCP, RAG, Hybrid Search, AWS</p>
              </article>

              {/* ThinkNet */}
              <article className="border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-xl font-medium text-white">ThinkNet</h3>
                  <a href={LINKS.thinknetRepo} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-white/50 hover:text-white border border-white/15 px-3 py-1.5 rounded-full hover:border-white/30 transition-colors shrink-0" aria-label="ThinkNet GitHub repository">
                    Code
                  </a>
                </div>
                <p className="text-white/60 text-[15px] leading-relaxed mb-2">
                  <span className="text-white/80 font-medium">Problem:</span> Deep research on a topic takes hours of reading and cross-referencing across dozens of sources.
                </p>
                <p className="text-white/60 text-[15px] leading-relaxed mb-2">
                  <span className="text-white/80 font-medium">Decision:</span> 8 specialized agents (crawl, extract, synthesize, cite) running in parallel on LangGraph. Firecrawl MCP for real-time web access instead of static indexes.
                </p>
                <p className="text-white/60 text-[15px] leading-relaxed mb-3">
                  <span className="text-white/80 font-medium">Result:</span> Produces cited research reports in minutes. Each claim links back to its source URL.
                </p>
                <p className="text-xs text-white/50">LangGraph, AWS Bedrock, Firecrawl MCP</p>
              </article>
            </div>
          </div>
        </section>

        {/* ── Open Source ──────────────────────────────────────── */}
        <section id="oss" className="py-20 md:py-28 px-6 md:px-12 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl text-white mb-4">Open Source</h2>
            <p className="text-white/50 text-[15px] mb-10">
              <span className="text-white font-semibold">49 PRs</span> merged into <span className="text-white font-semibold">30+ repos</span>.
            </p>

            <div className="border border-white/10 rounded-xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-xs font-mono uppercase tracking-wider">
                    <th className="px-5 py-3">Repository</th>
                    <th className="px-5 py-3 hidden sm:table-cell">Contribution</th>
                    <th className="px-5 py-3 text-right">Stars</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3">
                      <a href="https://github.com/CopilotKit/awesome-copilot/pulls?q=is%3Apr+author%3Ahashwnath+is%3Amerged" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                        awesome-copilot
                      </a>
                      <p className="text-white/50 text-xs sm:hidden mt-1">Agentic eval skill</p>
                    </td>
                    <td className="px-5 py-3 text-white/50 hidden sm:table-cell">Agentic eval skill</td>
                    <td className="px-5 py-3 text-right font-mono text-white/50">40K+</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3">
                      <a href="https://github.com/microsoft/agent-framework/pulls?q=is%3Apr+author%3Ahashwnath+is%3Amerged" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                        microsoft/agent-framework
                      </a>
                      <p className="text-white/50 text-xs sm:hidden mt-1">Agent message handling fix</p>
                    </td>
                    <td className="px-5 py-3 text-white/50 hidden sm:table-cell">Agent message handling fix</td>
                    <td className="px-5 py-3 text-right font-mono text-white/50">14K+</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3">
                      <a href="https://github.com/CopilotKit/CopilotKit/pulls?q=is%3Apr+author%3Ahashwnath+is%3Amerged" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                        CopilotKit
                      </a>
                      <p className="text-white/50 text-xs sm:hidden mt-1">Multiple contributions</p>
                    </td>
                    <td className="px-5 py-3 text-white/50 hidden sm:table-cell">Multiple contributions</td>
                    <td className="px-5 py-3 text-right font-mono text-white/50">16K+</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3">
                      <a href="https://github.com/lancedb/lancedb/pulls?q=is%3Apr+author%3Ahashwnath+is%3Amerged" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                        LanceDB
                      </a>
                      <p className="text-white/50 text-xs sm:hidden mt-1">Bug fixes</p>
                    </td>
                    <td className="px-5 py-3 text-white/50 hidden sm:table-cell">Bug fixes</td>
                    <td className="px-5 py-3 text-right font-mono text-white/50">5K+</td>
                  </tr>
                  <tr className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3">
                      <span className="text-white/50">+ sqlglot, OpenTelemetry, MCP SDK, others</span>
                    </td>
                    <td className="px-5 py-3 text-white/50 hidden sm:table-cell">Various fixes and features</td>
                    <td className="px-5 py-3 text-right font-mono text-white/50"></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6">
              <a
                href={LINKS.mergedPRs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
              >
                View all merged PRs
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* ── Writing ──────────────────────────────────────────── */}
        <section id="writing" className="py-20 md:py-28 px-6 md:px-12 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl text-white mb-12">Writing</h2>

            <div className="space-y-6">
              <Link
                href="/writing/knowledgemcp-tokens"
                className="block border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors group"
              >
                <p className="text-xs font-mono text-white/50 mb-2">Dec 2026 &middot; 4 min read</p>
                <h3 className="text-lg font-medium text-white group-hover:text-white/90 mb-2">
                  How KnowledgeMCP cuts agent input from 3,400 tokens to 500
                </h3>
                <p className="text-sm text-white/50">
                  Why standard RAG overfetches, how hybrid search plus aggressive filtering fixes it, and the production results.
                </p>
              </Link>

              <Link
                href="/writing/mcp-server-scale"
                className="block border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors group"
              >
                <p className="text-xs font-mono text-white/50 mb-2">Dec 2026 &middot; 5 min read</p>
                <h3 className="text-lg font-medium text-white group-hover:text-white/90 mb-2">
                  Running an MCP server at 1,000+ requests per minute
                </h3>
                <p className="text-sm text-white/50">
                  Connection pooling, caching, and query optimization that took a single-process server to production scale.
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────────── */}
        <section id="contact" className="py-20 md:py-28 px-6 md:px-12 border-t border-white/5">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl text-white mb-4">Get in touch</h2>
            <p className="text-white/50 text-[15px] mb-10">
              Open to SDE, forward deployed, and applied AI roles in AI infra and agents.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-12">
              <a
                href={LINKS.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-white text-black hover:bg-white/90 transition-colors"
                aria-label="Book a 15-minute call"
              >
                <CalendarIcon className="w-4 h-4" />
                Book 15 min
              </a>
              <a
                href={`mailto:${LINKS.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                {LINKS.email}
              </a>
              <a
                href={LINKS.resume}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                Download Resume
              </a>
            </div>

            <div className="flex gap-3 mb-16">
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors" aria-label="GitHub profile">
                <GitHubIcon />
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors" aria-label="LinkedIn profile">
                <LinkedInIcon />
              </a>
            </div>

            {/* Education + Certs */}
            <div className="border-t border-white/5 pt-10">
              <div className="grid sm:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-sm font-mono text-white/40 uppercase tracking-wider mb-3">Education</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-white text-[15px] font-medium">MS Computer Science <span className="font-mono text-white/70">(3.93/4.0)</span></p>
                      <p className="text-white/40 text-sm">Arizona State University, 2025</p>
                    </div>
                    <div>
                      <p className="text-white/70 text-[15px]">BTech Information Technology</p>
                      <p className="text-white/50 text-sm">NIT Jalandhar, 2023</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-mono text-white/40 uppercase tracking-wider mb-3">Certifications (2026)</h3>
                  <div className="space-y-3">
                    <div>
                      <a href="https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/" target="_blank" rel="noopener noreferrer" className="text-white/80 text-[15px] hover:text-white underline decoration-white/20 hover:decoration-white/50 transition-colors">Microsoft AI Solutions Architect</a>
                      <p className="text-white/50 text-xs font-mono">Exam AB-100</p>
                    </div>
                    <div>
                      <a href="https://resources.github.com/learn/certifications/" target="_blank" rel="noopener noreferrer" className="text-white/80 text-[15px] hover:text-white underline decoration-white/20 hover:decoration-white/50 transition-colors">GitHub Agentic AI Developer</a>
                      <p className="text-white/50 text-xs font-mono">Exam GH-600</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-8 px-6 md:px-12">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>Last updated Dec 2026</p>
          <p>&copy; 2026 Hashwanth Sutharapu</p>
        </div>
      </footer>
    </>
  );
}
