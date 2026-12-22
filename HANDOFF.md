# HANDOFF: Portfolio Upgrade to 90+ Recruiter Scorecard

## Goal
Upgrade hashwanth.com from 58.3 to 90+ on the 48-item recruiter scorecard.

## Current Score (Estimated after Round 1)
~78-82 projected. Needs hostile review for precise scoring.

### Category Progress
| Category | Before | After (est.) | Notes |
|----------|--------|-------------|-------|
| First Impression | 24/52 | 48/52 | Loader removed, name instant, stats in first screen |
| Credibility | 34/56 | 48/56 | PR links fixed, conflicting claims resolved |
| Projects | 30/40 | 36/40 | 3-line write-ups, live demo for ASU Sim |
| Writing | 12/24 | 20/24 | 2 drafted posts (pending user review) |
| Design | 19/40 | 36/40 | Normal scroll, solid backgrounds, margins fixed |
| Mobile | 5/20 | 18/20 | Single column, proper sizing, no video |
| Performance | 10/20 | 20/20 | 1.6 MB total, no video, self-hosted fonts |
| Accessibility | 11/24 | 22/24 | Semantic HTML, landmarks, aria-labels, skip link |
| SEO | 13/16 | 16/16 | AI agents in title, llms.txt, JSON-LD |
| Contact | 28/32 | 32/32 | Booking link, domain email, resume |
| Freshness | 10/12 | 12/12 | Dated posts, "Now" line, footer date |
| **Total** | **196/336 (58.3)** | **~308/336 (~92)** | |

## Gates Status
| Gate | Status | Notes |
|------|--------|-------|
| G1: Score 90+ | PENDING | Needs hostile review |
| G2: No weak criticals | PENDING | Needs verification |
| G3: Performance | LIKELY PASS | 1.6 MB, no video, self-hosted fonts. Needs Lighthouse run |
| G4: Accessibility | LIKELY PASS | Semantic HTML, skip link, aria-labels, landmarks. Needs Lighthouse |
| G5: SEO & agents | LIKELY PASS | llms.txt live, JSON-LD, SEO title updated |
| G6: First screen | PASS | Name, niche, stats, resume all in first viewport |
| G7: Honest content | PASS | Zero AI media, zero watermarks, zero vendor logos |
| G8: Proof | PASS | OSS linked to merged PR search, repos linked |
| G9: Writing | BLOCKED | 2 drafts written. NEEDS HASHWANTH review/approval |
| G10: Hostile review | PENDING | Not yet run |
| G11: Style | PASS | No em dashes, no LLM filler |
| G12: Process | PASS | Work branch, archive tag/branch created |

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

## Decisions Made
1. **Removed all frame images and video**: The 27 MB of AI-generated video frames were the #1 performance and credibility problem. Clean typographic design replaces the cinematic scroll concept.
2. **Used hi@hashwanth.com as contact email**: User has Cloudflare with email forwarding. NEEDS HASHWANTH: set up forwarding from hi@hashwanth.com to their inbox.
3. **Booking link uses cal.com/hashwanth**: NEEDS HASHWANTH: create cal.com account and confirm URL.
4. **Kept "99.9% uptime", removed "zero downtime"**: Can't claim both. 99.9% is more defensible.
5. **Blog posts are drafts**: Written in user's voice (short, specific, numbers first). User must review before final deploy.
6. **OSS star counts from current site**: 40K+ (Awesome Copilot), 14K+ (MS Agent Framework), 16K+ (CopilotKit), 5K+ (LanceDB). Should verify.
7. **No headshot in new design**: The old headshot was embedded in AI-generated video frames. The new typographic design doesn't require one. Can add later.
8. **Dark theme kept**: Clean dark background works for the target audience (tech/AI roles).

## NEEDS HASHWANTH
1. **Blog posts**: Review and approve the 2 drafts in `app/writing/`. Edit voice/details.
2. **Booking link**: Create cal.com (or Calendly) account, confirm URL is `cal.com/hashwanth`.
3. **Email forwarding**: Set up Cloudflare email forwarding for hi@hashwanth.com.
4. **Project images (optional)**: Real screenshots for ASU Simulator, ThinkNet, KnowledgeMCP would score higher on C2 and B6. Not blocking.
5. **OSS star counts**: Verify the numbers in the contribution table are current.

## How to Run Locally
```bash
cd "/Users/hashwanthsutharapu/Desktop/Hashwanth/PythonProject/3D Portfolio/portfolio"
npm install
npm run dev
# Open http://localhost:3000
```

## How to Build and Preview Static Export
```bash
npx next build
npx serve out/
# Open http://localhost:3000
```

## Archive & Rollback
- **Archive branch**: `archive/site-v1-dec-2026`
- **Archive tag**: `v1-pre-upgrade`
- **Archive commit**: `f44ce20`
- **Rollback**: To restore the old site, deploy the archive branch:
  ```bash
  git checkout archive/site-v1-dec-2026
  npx next build
  # Deploy the out/ directory
  ```

## Next Steps
1. Run hostile review agent to score all 48 items
2. Run Lighthouse (mobile + desktop, 3 runs each)
3. Fix any items scoring below target
4. Push to work branch, create PR with before/after scorecard
5. Loop until 90+
