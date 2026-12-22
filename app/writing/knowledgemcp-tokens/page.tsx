import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'How KnowledgeMCP cuts agent input from 3,400 tokens to 500 | Hashwanth Sutharapu',
  description: 'Why standard RAG overfetches, how hybrid search plus aggressive filtering fixes it, and the production results at MAQ Software.',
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
          <p className="text-xs font-mono text-white/50 mb-4">Dec 2026 &middot; 4 min read</p>
          <h1 className="font-display text-3xl md:text-4xl text-white mb-8">
            How KnowledgeMCP cuts agent input from 3,400 tokens to 500
          </h1>

          <div className="prose prose-invert max-w-none space-y-6 text-white/70 text-[15px] leading-relaxed">
            <p>
              AI agents work best when you give them exactly the context they need. Nothing more.
            </p>

            <p>
              The problem with standard RAG: you search a knowledge base, get back 10 chunks
              that sort-of match your query, and dump them all into the prompt. The model sees
              3,400 tokens of loosely related text and starts hallucinating connections that
              don't exist.
            </p>

            <p>KnowledgeMCP takes a different approach.</p>

            <h2 className="text-xl font-medium text-white mt-10 mb-4">Hybrid search, then filter hard</h2>

            <p>
              First, run both keyword and vector search in parallel. Keyword search catches
              exact terms (product names, error codes, version numbers) that vector embeddings
              miss. Vector search handles semantic similarity. Merge the results.
            </p>

            <p>
              Then the aggressive part: a relevance scoring layer evaluates each chunk against
              the original query and throws out anything below threshold. Most RAG systems skip
              this step because it adds latency. But the latency cost (50-80ms) pays for itself
              when the LLM processes 500 tokens instead of 3,400.
            </p>

            <h2 className="text-xl font-medium text-white mt-10 mb-4">Why MCP</h2>

            <p>
              The Model Context Protocol gives AI agents a clean tool interface: &quot;search
              knowledge base&quot; becomes a function call with typed parameters. No prompt
              engineering to format the query. No string parsing to extract results. The agent
              calls the tool, gets grounded context, and moves on.
            </p>

            <h2 className="text-xl font-medium text-white mt-10 mb-4">Results</h2>

            <p>
              In production at MAQ Software, KnowledgeMCP serves context to AI agents helping
              500+ enterprise analysts. The input reduction from 3,400 to 500 tokens cuts
              inference costs and, more importantly, reduces hallucination. When the model only
              sees relevant context, it stays grounded.
            </p>

            <p>
              The server runs on AWS with 99.9% uptime. Source:{' '}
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
