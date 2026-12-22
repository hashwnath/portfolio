import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Running an MCP server at 1,000+ requests per minute | Hashwanth Sutharapu',
  description: 'Connection pooling, caching, and query optimization that took a single-process server to production scale at MAQ Software.',
};

// NEEDS HASHWANTH: Review and approve this draft. Edit voice/details as needed.

export default function Post() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed]">
      <header className="border-b border-white/5">
        <nav className="max-w-3xl mx-auto px-6 md:px-12 h-16 flex items-center">
          <Link href="/" className="text-sm text-white/50 hover:text-white transition-colors">
            &larr; Back
          </Link>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <article>
          <p className="text-xs font-mono text-white/50 mb-4">Dec 2026 &middot; 5 min read</p>
          <h1 className="font-display text-3xl md:text-4xl text-white mb-8">
            Running an MCP server at 1,000+ requests per minute
          </h1>

          <div className="prose prose-invert max-w-none space-y-6 text-white/70 text-[15px] leading-relaxed">
            <p>
              When three teams depend on your MCP server for real-time knowledge access,
              it needs to handle load.
            </p>

            <p>
              Here is how KnowledgeMCP went from handling a few requests to sustaining 1,000+
              per minute without falling over.
            </p>

            <h2 className="text-xl font-medium text-white mt-10 mb-4">The starting point</h2>

            <p>
              A single-process Python server behind a basic deployment. Fine for development.
              Falls apart when 500+ enterprise users hit it during peak hours through their
              AI agents.
            </p>

            <h2 className="text-xl font-medium text-white mt-10 mb-4">
              Connection pooling matters more than you think
            </h2>

            <p>
              The first bottleneck was database connections. Every request opened a new
              connection to the vector store, ran a query, closed it. At 100 req/min this
              was invisible. At 500 it added 200ms per request.
            </p>

            <p>
              Connection pooling with a warm pool of 20 persistent connections dropped that
              to under 5ms. The fix took 30 minutes to implement and bought 5x headroom.
            </p>

            <h2 className="text-xl font-medium text-white mt-10 mb-4">Cache the obvious stuff</h2>

            <p>
              About 40% of agent queries are repeated within a 5-minute window. Same analyst,
              same topic, slightly different phrasing. A TTL cache keyed on normalized query
              text eliminated redundant vector searches entirely.
            </p>

            <h2 className="text-xl font-medium text-white mt-10 mb-4">
              Optimize what you send, not just what you receive
            </h2>

            <p>
              The 4,000 to 2,500 token optimization was not about the server. It was about
              how the AI agents formatted their requests. By structuring the MCP tool
              parameters to include query intent (lookup vs. comparison vs. summary), the
              server could pick the right search strategy upfront instead of running all
              strategies and merging.
            </p>

            <h2 className="text-xl font-medium text-white mt-10 mb-4">Where it landed</h2>

            <p>
              1,000+ requests per minute sustained. 99.9% uptime across three teams. The
              server runs on AWS with auto-scaling, but the scaling rarely kicks in because
              the caching and connection pooling handle most of the load at base capacity.
            </p>

            <p>
              The lesson: performance problems at this scale are almost never about compute.
              They are about I/O patterns and redundant work.
            </p>

            <p>
              Source:{' '}
              <a
                href="https://github.com/hashwnath/KnowledgeMCP"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 underline hover:text-white"
              >
                github.com/hashwnath/KnowledgeMCP
              </a>
            </p>
          </div>
        </article>
      </main>
    </div>
  );
}
