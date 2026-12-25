# acp-lending.com — site spec for any AI working on this repo

Read this whole file before changing anything. It is the single source of truth
for how this site is built and changed. If a request conflicts with this file,
follow the request and update this file in the same commit.

## 1. How changes ship
- This repo (stevejwaller/acp-lending, branch `main`) IS the website.
  Every push to `main` auto-deploys to Cloudflare Pages project `acplending`
  (acp-lending.com) in about a minute.
- ALL changes go through a commit to `main`. Never edit through the Cloudflare
  dashboard, never upload a zip to Pages, never publish site content into D1.
- One logical change per commit, with a plain-English message saying what
  changed and why. That is how anything can be rolled back.
- After pushing, verify on the live site (fetch the changed page) before
  calling the job done.

## 2. The base — never reset it
- The current base is commit `f4755de` (2 Nov 2026), also saved as branch
  `saved-2026-11-02`. All work builds on top of `main` as it stands.
- NEVER restore pages from `acplendingsitev61.zip`, any older zip, or any older
  commit. Those wipe later edits (this has happened and was costly).
- NEVER force-push `main`. Never rewrite history.
- Prefer ADDING new files/modules over rewriting existing core pages. Make
  exactly the change requested — nothing extra.

## 3. Locked items — change only with Steve's explicit OK
- Deal Executive Summary report format served by `/deal-analyzer/report`
  (sections: Executive Summary, Property Snapshot, ARV Analysis, Comparable
  Sales Exhibit A, Deal Economics (75%), Liquidity Check, Property Record,
  Pending Exhibits). Do not change its format or route.
- Analyzer loan amount (3 Nov 2026, Steve): 75% only — the lower of the approved
  loan-to-cost (default 90% of purchase + 100% of repairs, owner fields) and 75% of
  ARV. No 70% column. Lender and third-party closing costs (third-party estimated
  at 2.0% of the loan, owner field) sit after the purchase price and are paid at
  closing, never in the loan. Every chart and the profitability test are calculated
  at both the ACP recommended purchase price (75% of ARV less repairs) and the
  purchase price as submitted, side by side.
- Seller concession (24 Nov 2026, Steve approved): optional "Seller Concession /
  Credit" field on /analyze-deal. As-submitted figures only: loan-to-cost is sized
  on the purchase price net of the concession, and the credit reduces cash due at
  closing only up to the actual lender + third-party closing costs. Concession rows
  show in the report only when one is entered.
- Header menu (same on every page):
  - Client Tools: Pre-Approval, Deal Executive Summary Analyzer (/analyze-deal),
    DSCR Calculator, Request Financing (/request-financing), Forms, Investor
    Guidance, ACP Investor Brief, Commercial Credit Application, Case Studies.
  - Financing Products: Fix & Flip Bridge, DSCR Rental, Ground-Up Construction,
    Multifamily, Portfolio, Commercial Real Estate Loans.
  - About: About ACP Lending (/about) — added 9 Nov 2026 at Steve's request.
  - About: Videos (/videos) — added 25 Nov 2026 at Steve's request.
  - About: Ask a Lender (/ask) — added 25 Nov 2026 at Steve's request. Its Q&A
    lives in data/ask-qa.json (rendered by functions/ask/index.js); questions post to
    functions/ask/submit.js, which emails Steve and logs to D1 ask_questions.
  - About: Referral Partners (/partners) — added 26 Nov 2026 at Steve's request.
    Sign-ups post to functions/partners/submit.js, which emails Steve and logs to
    D1 partner_signups.
- Commercial Bridge Loans (/commercial-bridge-loans) — campaign landing page added
  26 Nov 2026 at Steve's request; not in the header menu. Requests post to
  functions/commercial-bridge/submit.js, which emails Steve (reply-to = borrower) and
  logs to D1 commercial_bridge_requests. No lender name or program code on the page.
- Double-Close Funding (/double-close-funding) — transactional funding landing page for
  Texas wholesalers, added 8 Dec 2026 at Steve's request; not in the header menu. Fee line:
  2.5% of the amount funded, $2,500 minimum, plus a $595 document fee; 48 hours from a complete
  file; max $1,000,000; no series LLCs. Intake asks for the deal numbers only (docs later) and
  posts to functions/double-close/submit.js, which emails Steve (reply-to = wholesaler) and logs
  to D1 double_close_requests. No lender name on the page.
- Houston Hard Money Loans (/houston-hard-money-loans) — local SEO page added 8 Dec 2026 at Steve's
  request; not in the header menu, linked from the homepage and the Texas pages. Steve's headline
  fix-and-flip/bridge terms (8 Dec 2026, revised same day): from 9.99% with 1% to 3% in points,
  advances up to 100%, closing about one week after a complete file — used on the homepage, Houston, Texas fix-and-flip, Texas bridge and Fix-and-Flip pages.
  Customer-facing copy speaks as the lender: no "institutional capital partners" wording (kept only in
  the privacy policy and the credit-authorization checkbox, which are legal disclosures).
- Request for Information submissions: the details email Steve only. The
  borrower gets only a short receipt with no figures (Steve, 4 Nov 2026).

## 4. Content rules
- No lender names anywhere customer-facing (forms, pages, reports). Use
  "Coming Soon" where a lender-routing section would go.
- No borrower or entity names on anything public.
- Every published article/post page says: the full report is on
  acp-lending.com, and investors can sign up at /investor-brief to get new
  reports by email.
- Each video appears on the site only once. Narration says "A-C-P" as letters.
- Customer-facing pages stay short: brief intro + terms chart.

## 5. Technical conventions
- Static HTML + `/css/style.css` + `/js/*.js`; Pages Functions in `functions/`.
  `pages_build_output_dir = "."` — every file in the repo is publicly served,
  so never commit secrets, keys, borrower data or internal notes. Secrets live
  as Pages secrets (e.g. PROPERTYREACH_API_KEY), not in files.
- Cache-busting: bump the `?v=` query on a CSS/JS file in every page that
  loads it when that file changes. `og-image` stays at `?v=2`.
- `_headers` (security headers/CSP) and `_redirects` must not be deleted.
  The CSP allows static.cloudflareinsights.com and challenges.cloudflare.com —
  keep both.
- The Daily Brief (/investor-brief/daily/) is served by the separate
  `acp-brief` worker, not this repo.
- Site email (4 Nov 2026) goes through the `acp-mailer` worker
  (`workers/acp-mailer/`, Cloudflare Email Service, built from this repo by
  Workers Builds). It sends from reports@mail.acp-lending.com with replies to
  owner@acp-lending.com, and is reachable only through the `MAILER` service
  binding. Helpers: `functions/_lib/mailer.js`. Transactional mail only —
  never marketing or cold email from this path.
- Deal Analyzer emails: borrowers' free summaries are emailed by
  `functions/analyze-deal/summary-email.js` (alert to Steve; logged in D1
  `analyzer_runs`). Paid reports Steve runs in owner mode are saved to /deals,
  where "Mark paid & email to borrower" sends a private link
  (/analyze-deal/r/<token>) plus an HTML copy.
- Facebook group rotation stamps (9 Nov 2026): D1 `fb_group_rotation` is written
  only from the committed log `functions/_lib/rotation-log.js`. Append entries,
  push, then load /rotation/apply once (idempotent; re-runs change nothing).
  To pause or drop a group (30 Nov 2026, Steve), add it to ROTATION_STATUS in the
  same file; the morning task only picks groups with status 'active'.
- Maturity-text reply links (16 Nov 2026, Steve): final maturity texts carry
  acp-lending.com/m/<code>. code = touch_log id in base 36 + first 4 base-36 chars
  of SHA-256("<id>:<phone_last10>") (functions/_lib/maturity-code.js). GET /m/<code>
  logs an 'opened' row and serves maturity-reply.html (noindex); POST /m/reply logs
  the answer to D1 maturity_replies and emails Steve. The page shows nothing personal.
  16 Nov 2026 (Steve): the page is a hub — see today's rate (refi a matured loan as
  bridge or DSCR, bridge for fix & flip / fix & rent, DSCR rental -> /rates?type=),
  Apply (/request-financing), or Call me. Rate clicks are logged by sendBeacon and
  emailed to Steve without changing touch_log status; Apply and Call me mark it replied.
- Approved texts from Steve's iMac (16 Nov 2026, Steve): the morning task writes D1
  text_batches/text_queue; Steve ticks and approves at /texts/approve?b=&k= (key from the
  morning email). A launchd job on the iMac (~/.acp-texts, installed from a file sent to
  Steve, token NOT in this repo) polls /texts/api/pending every 5 min, sends through
  Messages and reports to /texts/api/report. Sending only 9am-7pm Central, 30/day cap,
  re-checks do-not-contact / stop / replied and the 2-text cap at send time, never hands a
  text out twice, and emails Steve one summary per batch. "{link}" in a body becomes
  acp-lending.com/m/<code>. Code: functions/texts/[[path]].js. The iMac reaches the API at
  acplending.pages.dev (its curl lacks the TLS 1.3 that acp-lending.com requires) — keep that
  address serving the same functions.
  3 Dec 2026: the sender also claims rows still at 'queued' when their batch is 'approved' (a batch
  approved in chat rather than at /texts/approve). A session queuing texts writes its touch_log rows as
  'queued', never 'texted' — /texts/api/report flips them to 'texted' only when the iMac confirms the send.
- Case Studies (8 Dec 2026, Steve): /case-studies lists its hand-kept items plus every
  published Investor Brief post titled "Case Study..." (D1 brief_posts), merged newest first by
  js/case-studies.js from functions/case-studies/feed.js. New case studies need no page edit.
- Private dashboard (25 Dec 2026, Steve): /dashboard, functions/dashboard/[[path]].js. Not linked or
  indexed. It has its own password (salted hash in D1 dash_auth), not the
  /deals one; setting or resetting it uses a one-time link emailed only to Steve (dash_reset). Deals come from D1 deal_pipeline (stage, next_step, due_date, waiting_on, loan_request,
  fee_est, closed_date, last_activity) and the review notes from dash_findings; the outreach and website
  numbers are counted live. deal_pipeline is the one deal list: update it there, never in this repo.
- Pages must work at phone width (Steve and his clients use phones).

## 6. Before you finish
- Run through the changed pages on the live site, desktop and phone width.
- Update section 2 of this file if a new saved base is set.
