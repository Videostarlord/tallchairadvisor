# Session Brief — 2026-12-05

_Generated 2026-12-05T07:06:01.220Z. Deterministic, no model call. Everything below is joined from the pipeline's own data._

## Constraints on this session (read before proposing anything)

- **`no-snippet-work-on-aio-eaten-informational`** — Absolutely stop: ... farming AI-Overview-eaten informational queries (knee-pain, correct-dimensions, spec pages); meta-tweaking suppressed pages
- **`no-ctr-iteration-below-position-8`** — no meta/CTR iteration below pos 8
- **`no-thin-content-expansion-during-content-freeze`** — freeze new content ~30 days ... ship the monetization pivot before writing anything new

## Traffic

- **GSC 90d:** 36,000 impressions, **297 clicks**, CTR 0.825%, avg position 8.3
- **Momentum:** Impressions up 75.3% WoW (4078 vs 2326), clicks up 108.3% (50 vs 24), avg position stable
- **GA4 28d:** 893 sessions total — but Direct is 588 (66%), engagement 30.9%, 85s.
  **Treat ~306 non-Direct sessions as the real number.** Site-wide GA4 engagement metrics are not trustworthy while Direct dominates.
  - Direct: 588 (65.8%)
  - Organic Search: 278 (31.1%)
  - AI Assistant: 18 (2.0%)
  - Unassigned: 6 (0.7%)
  - Referral: 4 (0.4%)

## Opportunity (scored on ADDRESSABLE impressions)

| page | type | score | addressable | of total | pos |
|---|---|---:|---:|---:|---:|
| /monitor-arm-tall-people/ | near-p1 | 709.7 | 2129 | 3120 | 6.0 |
| /chairs/herman-miller-aeron/size-guide/ | content-depth | 689.5 | 538 | 1379 | 18.9 |
| /chairs/herman-miller-aeron/ | content-depth | 329 | 313 | 658 | 24.7 |
| /office-chairs-for-6-foot-4/ | near-p1 | 168 | 504 | 504 | 6.0 |
| /office-chairs-for-tall-people/ | near-p1 | 167.1 | 610 | 3959 | 7.3 |
| /office-chairs-for-6-foot-3/ | near-p1 | 149.1 | 522 | 522 | 7.0 |
| /chairs/steelcase-gesture/weight-limit/ | near-p1 | 137.3 | 515 | 515 | 7.5 |
| /review/leap-plus/ | near-p1 | 133.5 | 514 | 3174 | 7.7 |

**3 page(s) are AI/agent retrieval, not human demand — do not plan CTR work on these:**

- `/correct-chair-dimensions/` — 4,097 impressions, only 8.3% carry a named query. GEO asset; judge on AI-assistant referrals.
- `/chairs/herman-miller-aeron/tall-people/` — 1,166 impressions, only 3.0% carry a named query. GEO asset; judge on AI-assistant referrals.
- `/knee-pain-seat-depth/` — 3,943 impressions, only 3.0% carry a named query. GEO asset; judge on AI-assistant referrals.

## Conversion join — affiliate clicks × scroll depth × CTA position

_The 2026-08-28 finding: the page with its first CTA at 16% took 49 of 96 site-wide affiliate clicks; every page past ~60% took 0–3._

_`1st CTA at` is a MARKUP measure and overstates depth — nav is verbose in HTML but short on screen. Good for ranking pages against each other; measure the rendered position in a browser before acting on any single number._

| page | sessions | aff clicks | avg scroll | 1st CTA at (markup) |
|---|---:|---:|---:|---:|
| /office-chairs-for-tall-people/ | 214 | 112 | 38% | 15% |
| / | 85 | 0 | 16% | 26% |
| /review/leap-plus/ | 48 | 7 | 7% | 32% |
| /review/gesture/ | 45 | 1 | 9% | 22% |
| /correct-chair-dimensions/ | 42 | 1 | 15% | 16% |
| /review/aeron-size-c/ | 34 | 3 | 25% | 42% |
| /chairs/herman-miller-aeron/size-guide/ | 30 | 0 | 51% | 26% |
| /chairs/herman-miller-aeron/tall-people/ | 29 | 0 | 23% | 24% |
| /review/sihoo-doro-s300/ | 29 | 3 | 26% | 28% |
| /chairs/steelcase-leap-plus/ | 28 | 9 | 23% | 25% |
| /best-office-chairs-under-500/ | 26 | 10 | — | 26% |
| /chairs/steelcase-gesture/ | 26 | 3 | 18% | 34% |
| /chair-headrest-tall-people/ | 25 | 0 | 75% | 61% |
| /seat-cushion-height-tall-people/ | 25 | 3 | — | 72% |
| /knee-pain-seat-depth/ | 22 | 0 | — | 20% |

## Money

- Latest hand export: `raw/affiliate/2026-09-17-amazon-associates-report.md` (0d old on disk)
- Pipeline spend this ledger: **$20.55**
- Kill-list gate: **$100/month for 2–3 consecutive months.** See `wiki/pages/concepts/affiliate-performance.md` for where the gate stands.

## Open work the pipeline is tracking

- Ledger: {"open": 0, "closed": 65, "escalated": 1, "regressed": 3, "total": 69, "retractedSkipped": 0}
  - **collector:clarity** — collector clarity healthy, 27 row(s) at 2026-12-05T07:04:46.798Z
  - **/best-office-chairs-under-500/** — position 10.6 does not satisfy < 9.1
  - **/correct-chair-dimensions/** — missing Direct Answer block
  - **collector:amazon** — collector amazon unhealthy — affiliate data is 79 days stale — newest export is raw/affiliate/2026-09-17-amazon-associates-report.md (2026-09-17, dated by filename), SLA is 7 days. Amazon Associates → Reports → Download Report (all four: Category, Linked Product, Top Sellers, Tracking ID). Drop the CSVs in raw/affiliate/YYYY-MM-DD-amazon-csv/ and RECORD THE SELECTED DATE RANGE — the CSV does not contain it, and a window that is guessed rather than recorded has already caused one export in this archive to be misread as a second positive month. Amazon Associates exposes no reporting API for individual associates (PRD §4, §10.2), and the 2026-08-09 session-replay workaround was retired 2026-08-26 — see wiki/synthesis/decisions-log.md. Affiliate data is hand-exported by Jackson. This collector reports export staleness only; it never pulls, estimates, or infers affiliate revenue.
  - **/chair-specs/** — meta description is 215 chars, outside [130, 165]
  - **/best-office-chairs-under-500/** — position 10.6 does not satisfy < 9.1

---

_Sections are generated from data only. Nothing here is a recommendation — the point is that a session starts from the same facts every time, in seconds rather than in twenty minutes of gathering._
