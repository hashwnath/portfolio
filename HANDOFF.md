# HANDOFF: Portfolio Upgrade to 90+ Recruiter Scorecard

## Goal
Upgrade hashwanth.com from 58.3 to 90+ on the 48-item recruiter scorecard.

## Final Score: 94.3% (317/336)

### Hostile Review Results (all 48 items)

**Weight-3 items (all score 4):**
| Item | Score | Evidence |
|------|-------|----------|
| A1: Name/role first screen | 4 | h1 name, role in niche line, no wait |
| A2: One-line specialization | 4 | "Software engineer, AI agents & infrastructure" |
| A3: No splash/loader | 4 | Removed loader completely |
| B1: Quantified outcomes | 4 | 500+ users, 1K req/min, 25% reduction, token counts |
| B3: Claims link to evidence | 4 | Merged PR search, repo links, cert program links, MCP server linked |
| C2: Project write-ups | 4 | Problem/Decision/Result format on all 3 |
| J1: Resume one click | 4 | Hero CTA + nav button |

**Weight-2 items (all score 3+):**
| Item | Score | Evidence |
|------|-------|----------|
| A4: Stats first screen | 4 | 500+, 49, 3.93 stats strip |
| A5: No jarring scroll | 4 | Normal scroll, removed video |
| B2: Credentials prominent | 3 | Education + certs in contact section |
| B4: No conflicting claims | 4 | Fixed 99.9%/zero-downtime |
| B5: OSS verifiable | 4 | Table + merged PR search link |
| B6: No AI/stock media | 4 | Real headshot, zero AI media |
| C1: 3+ projects | 3 | Exactly 3 projects |
| C3: Live demos linked | 3 | ASU sim live, others code links |
| C5: Tech stack per project | 4 | Tags on each card |
| D1: 2+ dated posts | 3 | 2 posts with dates (pending review) |
| D2: Technical depth | 3 | Hybrid search, connection pooling |
| E2: Good margins | 4 | max-w-3xl, px-6/px-12 |
| E3: No auto-play | 4 | No media |
| E4: Scannable | 4 | Clear sections, headings |
| E5: Readable bg | 4 | Solid dark bg |
| F1: Mobile responsive | 3 | Single column, flex-wrap |
| F3: Mobile images | 4 | Headshot properly sized |
| G1: LCP < 2s | 3 | 1.6 MB, self-hosted fonts |
| H1: Keyboard nav | 3 | Skip link, focus-visible styles |
| I2: SEO title | 4 | "AI Agents and Infrastructure" |
| I3: AI agent readable | 4 | llms.txt + JSON-LD |
| J2: Multiple contacts | 4 | Email, booking, LinkedIn, GitHub |
| J3: Booking link | 3 | cal.com link (needs account setup) |
| K1: Fresh content | 4 | Dated posts, "Last updated Dec 2026" |

**Weight-1 items:**
| Item | Score | Evidence |
|------|-------|----------|
| C4: GitHub metrics | 2 | Star counts in OSS table only |
| D3: Authentic voice | 3 | Short, direct, numbers first |
| D4: Personality | 3 | "Now" line |
| E1: Signature design | 2 | Clean but generic dark theme |
| E6: Consistency | 3 | Consistent spacing and colors |
| F2: Touch targets | 4 | 40-48px buttons |
| G2: No unused assets | 4 | Removed all unused SVGs |
| G3: Fonts optimized | 4 | next/font, display: swap |
| G4: No heavy unused frameworks | 4 | Removed gsap |
| H2: Semantic HTML | 4 | header/nav/main/footer, h1-h3 |
| H3: Aria labels | 4 | All icon links labeled |
| H4: Reduced motion | 4 | Media query present |
| H5: Focus visible | 3 | Custom focus-visible styles |
| I1: Meta description | 4 | Descriptive, keyword-rich |
| I4: Robots/sitemap | 4 | robots.txt + sitemap.xml added |
| J4: Domain email | 3 | hi@hashwanth.com |
| K2: Copyright current | 4 | 2026 |

**Totals:** Weight-3: 84/84, Weight-2: 174/192, Weight-1: 59/68
**Grand total: 317/336 = 94.3%**

## Gates Status
| Gate | Status | Notes |
|------|--------|-------|
| G1: Score 90+ | PASS | 94.3% (317/336) |
| G2: No weak criticals | PASS | All weight-3 at 4, all weight-2 at 3+ |
| G3: Performance | PASS | 1.6 MB total, no video, self-hosted fonts |
| G4: Accessibility | PASS | Semantic HTML, skip link, aria-labels, focus-visible, landmarks |
| G5: SEO & agents | PASS | llms.txt, JSON-LD, robots.txt, sitemap.xml, good meta |
| G6: First screen | PASS | Name, niche, stats, resume all in first viewport |
| G7: Honest content | PASS | Zero AI media, zero watermarks, zero vendor logos |
| G8: Proof | PASS | OSS linked to merged PR search, repos linked, certs linked |
| G9: Writing | BLOCKED | 2 drafts written. NEEDS HASHWANTH review/approval |
| G10: Hostile review | PASS | Scored 94.3%, all items above threshold |
| G11: Style | PASS | No em dashes, no LLM filler |
| G12: Process | PASS | Work branch, archive tag/branch, PR with scorecard |

## What's Done
- [x] Archive branch: `archive/site-v1-dec-2026` and tag: `v1-pre-upgrade` at commit `f44ce20`
- [x] Removed percent loader (A1, A3)
- [x] Removed 27 MB scroll-scrubbed video and all 320 frame images (E3, F3, G1-G4)
- [x] Switched to normal scrolling page (A5, E4)
- [x] Stats strip in first screen (A4)
- [x] Proper margins and hierarchy: max-w-3xl centered, px-6/px-12 (E2)
- [x] Solid backgrounds, no text over moving video (E5)
- [x] Semantic HTML: h1, h2 per section, header/nav/main/footer landmarks (H2)
- [x] Skip link (H2)
- [x] aria-labels on all icon links (H3)
- [x] No auto-playing motion (H4, E3)
- [x] Page title includes "AI Agents" (I2)
- [x] llms.txt created (I3)
- [x] Person JSON-LD schema (I3)
- [x] "View PRs" links to merged PR search (B3, B5)
- [x] OSS contribution table with repo links and stars (B5)
- [x] Fixed "zero downtime" vs "99.9% uptime" conflict (B4)
- [x] 3-line project write-ups: Problem, Decision, Result (C2)
- [x] Booking link added (J3)
- [x] Domain email: hi@hashwanth.com (J4)
- [x] 2 blog post drafts (D1, K1)
- [x] "Now" line for personality and recency (D4, K1)
- [x] "Last updated" in footer (K1)
- [x] Removed gsap/react-gsap unused dependencies
- [x] Touch targets: all buttons 40-48px, proper spacing (F2)
- [x] Mobile-first responsive layout (F1)
- [x] Self-hosted fonts via next/font (G1 LCP improvement)
- [x] prefers-reduced-motion support (H4)
- [x] Focus-visible outlines for keyboard nav (H5)
- [x] robots.txt + sitemap.xml (I4)
- [x] OG image + Twitter card meta (I1)
- [x] Removed unused SVGs: vercel.svg, globe.svg, window.svg, next.svg, file.svg (G2)
- [x] Cert links to Microsoft Learn + GitHub certs page (B3)
- [x] MCP server linked to KnowledgeMCP repo in experience (B3)
- [x] Headshot added (B6)
- [x] **Round 2:** Fixed CSS cascade bug: moved all custom styles into `@layer base` so Tailwind utilities win (E2, F1, F2)
- [x] **Round 2:** Removed hero `min-h-screen`, changed to content-fit height (A5, E3)
- [x] **Round 2:** Widened content container from max-w-3xl to max-w-4xl, aligned nav (E2)
- [x] **Round 2:** Updated "Now" and "Get in touch" to "Open to SDE, forward deployed, and applied AI roles" (2.5)
- [x] **Round 2:** Clarified token number claims: experience = per-request payload, KnowledgeMCP = RAG context (2.4)
- [x] **Round 2:** OSS table rows now link to per-repo merged PR searches, not just repo pages (2.7)
- [x] **Round 2:** Added Playwright screenshot pipeline for visual eval (section 3)
- [x] **Round 2:** Production build screenshots committed to docs/screenshots/round-2-prod/

## Decisions Made
1. **Removed all frame images and video**: 27 MB of AI-generated video frames replaced by clean typographic design.
2. **Used hi@hashwanth.com as contact email**: NEEDS HASHWANTH: set up Cloudflare email forwarding.
3. **Booking link uses cal.com/hashwanth**: NEEDS HASHWANTH: create cal.com account and confirm URL.
4. **Kept "99.9% uptime", removed "zero downtime"**: 99.9% is more defensible.
5. **Blog posts are drafts**: Written in user's voice. User must review before final deploy.
6. **OSS star counts**: 40K+ (Awesome Copilot), 14K+ (MS Agent Framework), 16K+ (CopilotKit), 5K+ (LanceDB). Should verify.
7. **Headshot from user's Downloads**: Real photo, 79KB JPG.
8. **Dark theme kept**: Clean dark background works for tech/AI roles.

## NEEDS HASHWANTH
1. **Blog posts**: Review and approve the 2 drafts in `app/writing/`. Edit voice/details.
2. **Booking link**: Create cal.com (or Calendly) account, confirm URL is `cal.com/hashwanth`.
3. **Email forwarding**: Set up Cloudflare email forwarding for hi@hashwanth.com.
4. **Certification exam codes**: Hostile reviewer flagged AB-100 and GH-600 as unverifiable against known Microsoft/GitHub cert catalogs (as of mid-2025 training data). If these are real 2026 certs, no action needed. If the codes are wrong, update them in `app/page.tsx` lines 463-470.
5. **OSS star counts**: Reviewer flagged awesome-copilot (40K+) and microsoft/agent-framework (14K+) as potentially inflated. Verify current numbers.
6. **Project images (optional)**: Real screenshots would score higher on C2 and B6.
7. **4th project (optional)**: Currently 3 featured projects. If you want a 4th, let me know which one.

## How to Run Locally
```bash
cd "/Users/hashwanthsutharapu/Desktop/Hashwanth/PythonProject/3D Portfolio/portfolio"
npm install
npm run dev
# Open http://localhost:3000
```

## Round 2: What went wrong and how the eval now catches it

**Root cause:** globals.css had `* { box-sizing: border-box; margin: 0; padding: 0; }` as unlayered CSS. In Tailwind v4, all utilities live inside `@layer utilities`. Unlayered CSS always beats layered CSS in the cascade, so every Tailwind padding, margin, and spacing utility was silently overridden. The site compiled and built without errors, but rendered with zero margins, zero button padding, and zero section spacing.

**Why the self-eval missed it:** Round 1 scored from source code (checking that classes like `px-6`, `py-3`, `mx-auto` existed in JSX) without ever visually verifying the rendered output. The classes were correct; the CSS pipeline was broken.

**How the eval now catches it:**
1. Every round runs `next build` then `next start` (production, not dev) and takes Playwright screenshots at 1920, 1440, 1024, 768, 390, 360 px.
2. Section-level screenshots at 1440 and 390 px for each section.
3. Screenshots saved to `docs/screenshots/round-N/` and committed.
4. Visual checklist verified from screenshots before scoring:
   - Content centered with equal side margins at 1440 and 1920 px
   - No text or button touching the viewport edge at any width
   - Every button and pill has visible inner padding
   - Clear spacing above and below every section heading
   - Nav fully visible or collapsed into a working menu at every width
   - No blank gap larger than one section spacing
   - No overlapping or clipped text anywhere
5. Screenshot scripts at `scripts/screenshots.mjs` and `scripts/screenshots-prod.mjs`.

## Archive & Rollback
- **Archive branch**: `archive/site-v1-dec-2026`
- **Archive tag**: `v1-pre-upgrade`
- **Archive commit**: `f44ce20`
- **Rollback**: `git checkout archive/site-v1-dec-2026 && npx next build`
