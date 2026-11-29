# Jamloom work history (archived TODO, through 2026-11-13)

Verbatim copy of the former `TODO.md`; only relative links were adjusted for the new location. Active work is in [TODO.md](../TODO.md).

**SEO/GEO finish — November 16: PASS local.** Pricing page title ‘Pricing — AI song credits from $20’ with Product/Offer structured data; new search-visible /local-remixes landing page (the studio under /studio/ stays out of search) linked from home, Start, footer and sitemap; llms.txt lists the free first song, Local Remixes and the new guides. Google Search Console already registered by the owner.

**Music DNA time limit 480 → 720 s — November 28 (owner "yes").** First test song b66e5c24 ("I Will Never Die", worker 0aadd1b9, shift 3) completed in 227 s for $0.070 but skipped its second take: each take reloads the models (~3 min) and the 480 s guard left too little room. Style screen still failed (cinematic 11th of 37; swing top again, as in the first song — possible screen bias). L4 Music DNA execution/TTL now 720/780 s, cost cap $0.1388 → $0.1916; permits need ≥2100 s cycles (all stored permits are 2400). Site 253 tests PASS. Deployed fe4a62bc READY; headless capacity/operations/finance on fe4a62bc (hashes verified, guardian idle/off); guardian cron 200 on the new deployment, 0 5xx. Listening verdict on b66e5c24 pending.

**Worker release — November 28 (style adherence).** Image ghcr.io/sariserhan/jamloom/music-worker@sha256:0aadd1b92dc16708207f2e949d4cc0128f911d930a065f8efbc5b2b91ba3bf55 (run 46097397824, source a40634d9); site 608163f0 READY; Runpod endpoint switched while idle (only image and Runpod's version counter changed); headless capacity/operations/finance on 608163f0, guardian idle/off; image-pin identity and hardware/price check PASS; balance $60.81. Two guardian cron 503s at 02:33–02:34 UTC from the old deployment during the image/pin gap (identity refusal, as designed); 200 after. Test songs and owner listening: NOT RUN.

**Music DNA style adherence fix — November 28 (committed, not released).** Second take on a failed style screen, keeping the higher target score (bounded by the worker deadline; receipts carry `takes`), and ACE-Step turbo `shift=3.0` for Music DNA only (upstream recommends 3.0 for turbo; guidance_scale is ignored on turbo). Improvise unchanged at 1.0. 495 Python tests: 8 pre-existing failures (DJ/Afro house/groove/voice research), identical before the change. GPU verification and listening: NOT RUN.

**First Cinematic song — November 28: owner listening FAIL.** Run 90d06320 ("I Will Never Die", Soundtrack → Cinematic / epic, "The Last Light of Kirem") on worker 490364e9: technical PASS, cold start ~2.5 min, 209 s execution, ~$0.066, GPU stopped by itself. Owner: "not even close to be a cinematic epic." The plan and caption were cinematic (orchestra, brass, choir, cinematic drums); the automated style screen agreed with the owner (cinematic ranked 13th of 37; 1 matching window; top swing/reggaeton/latin) and the song was delivered with the style note. Only 1 of the last 6 hosted songs passed its style screen. The favorite was genre-only (planner did not know it); no reference audio is analyzed by design.

**Worker release — November 28.** Full worker image ghcr.io/sariserhan/jamloom/music-worker@sha256:490364e9dc2752856761183010cbaf8916c7c48c6f3f2298abfa1aea80b087ac (run 46086923406, source 5a574bf9) carries the uncertain-pop fallback, Cinematic and nine new styles. Site pins it; Runpod endpoint jl77hn92npt65k switched while idle; DB-backed wallet/capacity/song tests 99 PASS. First songs on the new styles: listening NOT RUN.

**Pre-push sweep — November 27: committed, not deployed.** A song that cannot start now shows ‘Your song didn’t start’ with the server’s reason and ‘No credits were used’ (Music DNA and Improvise); favorite cards keep the genre on one line under the title. Next.js 16.4.2 → 16.4.6 (seven moderate advisories; production audit 0). Local site sweep on 16.4.6: 124 visits (visitor, customer, owner; desktop and phone), 0 errors, 0 axe issues, 0 overflow; 253 site unit tests PASS. Production last 24 h: no 5xx; /null and lowercase /studio/licenses 404s come from crawlers (no page links them).

**Music DNA genre coverage — November 27: committed, not deployed.** Checked all 505 Apple Music genre names: 281 matched no style before. Added ~260 sub-genre names to existing styles (classical eras/forms, jazz, rock, soul, dance, ambient, African, Indian regional, Arabic/Khaleeji, Turkish, Cuban/Latin, Korean/Chinese/Anime → pop) and nine new styles: Holiday / Christmas, Children's / lullaby, Regional Mexican, Brazilian, Caribbean, Gospel / worship, Swing / crooner, Musical theatre, Enka / trot. 21 labels (places, comedy, spoken word, karaoke, effects, mixed religious) use the uncertain Pop fallback on purpose. The audio style screen gains related-style pairs; with 35 styles, existing styles face more rivals. Tests: Apple genre fixture, site–worker parity on every genre, 253 site unit tests and Python DNA/worker tests PASS. Ships with the full worker rebuild. Listening acceptance of every new style: NOT RUN.

**Cinematic / epic style — November 27: committed, not deployed.** New Music DNA direction ‘Cinematic / epic’ (orchestra, brass, choir, film-trailer drums, soaring vocals; 70–140 BPM). Catalogue genres Soundtrack, Score, Cinematic, Epic, Trailer, Film and Video Game now map to it (owner example: ‘I Will Never Die’, iTunes genre Soundtrack). The audio style screen treats Cinematic and Classical as related. Evaluation set gains a cinematic case. Ships with the same full worker rebuild; the runtime-overlay build no longer applies. Listening acceptance of cinematic songs: NOT RUN.

**Music DNA fixes — November 27: committed, not deployed.** Owner's signed-in Generate failed instantly (HTTP 422): no favorite's catalogue genre matched a direction, and the site and worker refused the song. Both matchers now fall back to Pop with zero coverage (style marked uncertain, per the owner rule); a parity test keeps site and worker identical. Needs a new worker image, deployed together with the site. Also: an empty list shows ‘Add a favorite to start’, signed-out visitors no longer see a disabled Generate button, and the sign-in panel mentions the free first song. Site DNA/playlist/taste tests and Python DNA/worker tests PASS; product-entry and taste browser tests FAIL at credit/sign-in mock steps the change does not touch (NOT RUN against the previous code).

**Vercel cost fix — November 17: deployed.** Jamloom's Fluid provisioned memory rose from ~$0.12 to ~$0.90 a day on 2026-11-09, when the every-minute crons kept instances warm. Removed the `/api/ai-dj/supervisor` cron (it was unconfigured in production and returned 503 every minute; the route and its tests remain) and set `/api/song-jobs` to 1 GB.

**Growth push — November 16: PASS local; hosted NOT RUN.** Free trial reopened design: 66 places, 25 credits, one funded GPU start per trial account (≤$49.50 of the owner's $50); price-aware pre-start credit check; trial offer leads the credits page; vertical 9:16 share video starting at the hook with a ‘make yours’ end card; public songs in the sitemap with MusicRecording data and a product-specific ‘make your own’ link; three new guides (favorite-artists generator, birthday song, 50 languages) and the outdated ‘prepare’ guide step fixed; launch kit in docs/marketing; admin shows free songs claimed. Runpod log confirmed every new-image worker used the cached singer weights (runpod-cache); cold starts remain 6–10.5 min of image download. Owner's second song completed 2026-11-16 15:41 UTC.

**First one-click song end to end — November 16: PASS technical; listening NOT RUN.** Owner pressed Generate at 02:02:18 UTC: GPU started and song queued; GPU ready and composing 02:13:04 (first cold start on new worker cb506d35, uncached); completed 02:16:53; ‘Your Jamloom song is ready’ email sent 02:17:24. Owner listening judgement pending.

**Cached-weights worker crash — November 16: fix built; hosted NOT RUN.** The owner's first song on worker fdf64e2e reached the GPU (01:28 UTC) but failed composing (composing-exit-1@shutil.py:384): ACE-Step's model_downloader copies its model code into each model folder with shutil.copy2, and those folders were symlinks into Runpod's read-only cache. No song had previously completed on that image. Fix: real writable model folders, linking only large weights and copying small files; unit test fails on the old code and passes now. Also: a permit's fingerprint mismatch after a worker update now disables only that permit's own money instead of blocking all GPU starts, closing sales and raising a false monitor alert (owner, reviewer and sales-share funding are unaffected). Earlier failures today: song refused after a quiet period, stale refused request kept as in-progress, guardian emergency stop on one DNS failure, and cancel of a never-created song — all fixed and deployed.

**Cancel fixes — November 15: PASS local.** All six cancel requests today (20:52, 21:49) targeted the request that never became a song; the server answered 404 and the page treated that as an error, leaving the stuck song on screen. Cancelling a missing song now clears it, and the progress bar gained a Cancel button usable from any page. Browser check PASS.

**Guardian hiccup tolerance — November 15: PASS local.** The owner's 22:00 one-click song queued correctly, but at 22:07:36 the headless guardian had one DNS failure (ENOTFOUND) and emergency-stopped the starting GPU; the song failed, credits were returned and the failure email was sent. Last 24 h: 15 failed checks of ~534 (≈3%), in runs of up to 3. The headless guardian now emergency-stops only after 6 consecutive failed checks (~60 s); one-shot runs still stop immediately and the hosted cron guardian is unchanged.

**Stale Music DNA request fix — November 15: PASS local.** After the 20:40 refusal the page kept the refused request id in localStorage as ‘in progress’, so every visit showed ‘We couldn’t finish this time’ and cancel attempts returned 404 (five at 20:52). The page now forgets a request when the server answered with a reason, and removes a saved request that does not exist. Browser regression check PASS.

**One-click queue fix — November 15: PASS local.** The owner's first one-click Generate (20:40 UTC) started the GPU but the song submit returned 503: queuing required a guardian heartbeat under 3 minutes while idle guardians check in every 30 minutes. Queuing now accepts the 35-minute idle heartbeat; dispatch still requires ready() with a fresh one. Regression test reproduces the failure before the fix.

**Site-wide polish — November 15: PASS local.** Live crawl of 101 pages: no broken links. Fixed: 16 customer-visible internal/outdated phrases (listening collection, ‘paid generation not open’, preparation, qualification, owner preview, validation); tab titles for sign-in/up, checkout, practice path and each singing lesson; switched-off catalogue page and its Community filter hidden and noindexed; account page copy and link order; two side-bar callouts restyled; three intentional hardware/canvas styles recorded as design-detector exceptions (0 findings); added llms.txt. Open for the owner: an internal legal-review note on /privacy.

**Home page redesign — November 15: PASS local.** One promise and one action: AI song generator hero with the playable Concrete Roots example, three steps (one click, email when ready), real songs, two ways to start, price block, compact list of other products, four-question FAQ with FAQPage data, and an absolute brand title. Phone page height 14,826 → 6,975 px; axe WCAG AA clean on desktop and phone; design detector clean; 252 unit tests PASS. Removed home-only components and the empty community notice.

**End-to-end audit before deploy — November 15: PASS local; hosted NOT RUN.** Production-state audit found and fixed: credit sales closed (no banked GPU revenue plus a 10-minute balance-freshness window against 30-minute reads); Apple reviewer starts unfunded (now the approved $3 reviewer allowance); owner starts consuming the permit and a permit-cap constraint failure once it was full (owner allowance now first); App Store buyers unable to generate (verified live App Store purchases now fund 20% immediately as an advance); a failed GPU start using a customer's daily start; queued songs waiting up to 30 minutes for refund after a stopped start; six-hourly false budget alerts in sales-share mode; owner blocked by a credit check; free-trial card and section shown while trials are off. Verification: 89 of 92 test files (remaining 3 test disabled legacy features: local remix sandbox with deleted fixtures, upload catalogue, and a no-database check that passes with its own script), 252 unit, 32 integration, 116 browser page visits with 0 problems, dock browser check PASS.

**One-click songs, site-wide progress bar and Your songs — November 15: PASS local; hosted NOT RUN.** Generate starts the GPU when needed and queues the song (credits held); it is dispatched automatically when ready, fails with refund and email if no GPU arrives, and emails “Your song is ready” on completion. A bottom progress bar follows the listener across pages, expands with a player when the song finishes, and links to the new /my-songs page (all Music DNA and Improvise songs, private and public). Also fixed private songs asking for a second price confirmation. Tests: 252 unit, capacity 18 (incl. one-click), songs 20, dna-commerce 11, revenue 11, integration 32; browser check of the bar and /my-songs PASS.

**Cache test and first-ready grace — November 15: PASS start-up; song NOT RUN.** New worker cold start measured 5 m 54 s (initializing 06:56:18 → ready 07:02:12) versus ~12 min before. The GPU then idled off after 2 minutes before Generate was pressed, so ready capacity now waits 5 minutes after first readiness (≈$0.04 more per start, within the $0.75 cycle) and the tab title announces readiness. Database tests updated for the private price (cloud-songs 20/20, dna-commerce 11/11); full-file sweep: only pre-existing environment failures (duration, generation-local, singing-recordings, also failing at 6bc0c229).

**Private surcharge, genre labels and slimmer worker — November 15: PASS local; hosted switch in progress.** Private songs +25% (DNA 25, Improvise 13). Music search and saved favorites show genre (TOOL vs TOOL$ mix-up). Worker `fdf64e2e` (19.3 GB vs 27.2 GB) takes singer weights from Runpod's cached ACE-Step/Ace-Step1.5 at the pinned revision; 11 worker suites and 252 site tests PASS. Measured: the 12-minute cold start is image download, not model load; a song ran 184 s GPU (~$0.06).

**GPU fallback rollout — November 15: PASS.** Deployed `df5da070` (Vercel Ready); headless capacity/operations/finance bundles switched to `df5da070` (hashes match manifest; guardian active, idle/off; monitor guardianOK, no alerts). Runpod endpoint now excludes only the RTX PRO 6000 MIG slice; live check PASS with L4, A5000 and 3090 each $0.75/h, workers 0/0. A song on A5000/3090 is NOT RUN yet.

**Neon free reset — November 15: PASS.** Owner switched Launch→Free; Neon reports a new period from 05:29:45 UTC with 0.0 CU-hours used.

**GPU fallbacks, owner allowance and idle tabs — November 15: PASS local (252 unit; capacity 16, revenue 11, songs 20, admin 9 database tests).** Production song hardware accepts L4, A5000 and 3090 at ≤$0.75/h. Owner songs get a $10/UTC-month allowance after the permit and skip the daily limit; customers rely on the sales share. Display refreshes pause after 5 idle minutes so unattended tabs stop waking Neon (6 h logs: ~180–380 polls per endpoint, 16 home views). Neon at 86.8/100 CU-hours; free reset not yet done.

**Site review and admin rework — November 15: PASS local (117 browser page visits clean: no errors, overflow or WCAG AA violations; 251 unit, 11 admin, 32 integration tests).** Fixed admin Billing BigInt crash and dead `/review` links. Admin Overview (attention list, GPU status, 7-day summary, readable audit log) and fuller Billing page. Pricing page plan cards and cost table; Pricing added to menu and footer; menu trimmed to 9 items; song makers first on home/Start; clearer credits balance, sign-up copy and animated GPU preparation with an honest no-GPU-available notice. Production GPU start at 02:15 UTC timed out after 20 minutes: Runpod reported the worker throttled (no L4 free); nothing spent.

**Admin credit gifts — November 14: PASS local (deploy pending owner approval).** Users page has a Give credits form per account (owner included): any whole number from 1 to 100,000 per gift, repeatable. Each gift is an audited promo lot (`user.credits`), live or test by the account's billing mode; it never adds GPU funding. Tests: 251 unit, 11 admin database PASS.

**Neon scale-to-zero redesign — November 14: PASS deployed; usage reduction NOT YET MEASURED.** Guardians check Runpod first and sweep the database every tick only while capacity is active, otherwise at :00/:30 (headless aligned, 35-minute backstop); monitors, notification retries and finance moved to :00/:30/13:00. Security review: provider idle check now requires endpoint id (fixed); relaxed 35-minute start heartbeat and up-to-30-minute idle song sweeps accepted as documented trade-offs. Observed after deploy: the compute was still woken by non-guardian traffic (02:11 UTC) and had not yet suspended. Baseline 80.0 CU-hours at 02:15 UTC; compare the daily rate (was 6.1). 251 site, 90 database and 32 integration tests pass. [Design](CLOUD_CAPACITY.md).

**Review permit applied — November 13: PASS.** Owner ran the prepared script: Vercel and both headless env files carry the $3/7-day permit; reviewer song allowance enabled. Production checks: monitor remaining $3.00, guardianOK, no alerts; guardian and song-jobs heartbeats 3 s old; no open cycle; song API 200. Reviewer-account song creation itself was not exercised.

**Apple agreement — November 13: PASS.** Owner accepted the pending App Store Connect agreement; the headless finance job succeeds again (September–November: no sales).

**Operations follow-through — November 13: PASS.** Song-jobs failure alert (migration 0037, verified backup/restore), local-only integration tests (32/32), all three headless bundles rebuilt and installed from one commit, progress log archived, Vercel CLI upgraded. Earlier pre-migration backups were lost in the Nov 9 build cleanup; a fresh verified backup exists. [Evidence](evidence/operations-followthrough-20261113/report.md).

**Customer-funded GPU timing — November 13: PASS deployed.** Owner rule: spend when customers pay more than it costs; owner selected only immediate counting. Captured live Stripe charges now fund their 20% GPU share at once instead of after Stripe payout availability; refunds/disputes still revoke. 90 wallet/capacity database tests and 248 site tests pass; the 3 integration tests fail identically on unchanged code (environment setup). [Policy](GPU_REVENUE.md).

**Tracker and operations follow-through — November 13: PASS.** Re-enabled the headless guardian at boot as a second stop path beside the hosted cron (both publish the heartbeat). Apple finance failures now log Apple's error code (Vercel); the 403 cause still needs owner action in App Store Connect. Free production checks pass: both public song APIs return 200 in cloud mode. Reset `TODO.md` to active tasks; archived the full former TODO as [work history](TODO_HISTORY.md) and the dated owner decisions as the [authorization record](AUTHORIZATIONS.md), with `AGENTS.md` now a current-rules summary.

**Hosted guardian — November 13: PASS deployed and verified.** The headless server rebooted on November 13 and its disabled guardian unit did not restart, closing generation and sending `guardian-stale` alerts. With owner approval, the every-minute Vercel `/api/song-jobs` cron now runs the stop-only guardian sweep and publishes the heartbeat; the freshness limit is 3 minutes in admission, credit release and the monitor. The headless watchdog is optional. 90 wallet/capacity database tests, 248 site tests and typecheck pass. Root cause of the hosted 503s: Vercel production lacked `JAMLOOM_CLOUD_COST_PROFILE`, so permit parsing threw and the song sweep failed every minute; with owner approval it is now `l4-2026-11-01` (matching the headless config). After redeploy the production heartbeat was 38 s old, `/api/song-jobs` returned 200 and no capacity cycle was open. The cron now logs its failing stage without raw messages. [Design and trade-off](CLOUD_CAPACITY.md).

**Build-folder and renders cleanup — November 9: PASS.** Deleted all 173 git-ignored `build-*` folders (about 19 GiB) and, with owner approval, 874 unused/unapproved render entries (33.3 GiB); free space about 110 GiB. Signed build-39/40 archives kept in `dist/ios-archives/`. renders/ keeps 125 entries (about 16 GiB): those used by code and those linked to owner approvals. Deleted audio is unrecoverable; its hashes/measurements stay in evidence. [Evidence](evidence/build-cleanup-20261109/report.md).

**Web operation and organic discovery — November 9: PASS local implementation; PARTIAL hosted follow-through.** Added original creation/credit guides, corrected stale product disclosures, fixed public-route indexing metadata, strengthened sitemap/structured data and prepared hosted daily Apple reporting. 248 site tests, 358 Academy CI checks and 30 Chromium/WebKit route checks pass. Owner confirms Search Console ownership and sitemap acceptance. Owner retained the physical-server guardian; the temporary Cloudflare probe was deleted without a plan purchase. Full 65% economics, actual bank evidence and recovery of two historical auditions remain unresolved. [Evidence](evidence/web-growth-20261109/report.md).

**Margin verification — November 9: PASS live evidence collection and renewal hold; FAIL low-volume scenarios; PARTIAL full qualification.** Endpoint/worker posted charges reconcile with zero residual; current song storage is 2.875 GB and settled customer revenue is zero. At 10,000 redeemed credits/month under the existing $150 shared allowance, Improvise is 45.34% and DNA 51.87%. Owner confirmed keeping the $150/month planning allowance; that input decision is complete. Actual-cost/utilization evidence, supported retention funding and representative whole-cycle costs remain required. Production continuation is verified held, zero resumed. No new GPU, price/policy change or deployment. [Evidence and exact closure criteria](evidence/margin-verification-20261109/report.md).

**Academy CI correction — November 9: PASS local regression; NOT RUN updated GitHub job.** Fixed the stale admin assertion that still expected generation to be disabled after the public launch. Web, Academy, admin, wallet, session and Pro suites plus studio preparation/typecheck pass against a disposable local database. Application behavior is unchanged. [Evidence](evidence/academy-ci-20261109/report.md).

**Financial follow-through — November 9: PASS Runpod cash buffer and deployed monitoring; PARTIAL bank matching/economics.** Source `e87d6241` is live. API verifies auto-pay $25 below $10 and notifications below $5; funding remains 20% of settled net revenue plus the unchanged seed. A $50 provider reload occurred while the old $100 threshold was active, before correction; current credit is $61.384561. Protected/public monitoring and independent services pass. Apple reports no sales; bank connection is unconfirmed. Current Vercel usage and Neon Free plan are verified, but full 65% qualification remains held. [Evidence](evidence/finance-followthrough-20261109/report.md).

**Operating automation — November 9: PASS public rollout and independent services; PARTIAL cash transfers/economics.** Source `05266011` is live. Daily Apple reports, reviewed payout reconciliation, refund holds, funded recharge alerts and guarded Creator continuation are configured. September–November Apple reports show no sales. Protected/public account, unpaid checkout, monitor and Chromium/WebKit checks pass; temporary data and the deployment copy are removed. Runpod auto-pay remains OFF: the console shows a $50 refill below $100, independent of revenue. Actual Apple bank payments still require reconciliation; 65% qualification remains held. [Evidence](evidence/operating-automation-20261109/report.md).

**Revenue-funded capacity — November 9: PASS implementation, migration and public rollout; PARTIAL cash automation.** Owner-approved 20% of settled net Stripe proceeds funds additional one-L4 cycles without renewing the finite seed grant. Refund debt, idempotency, cash availability and shutdown bounds are enforced; provider recharge, actual Apple proceeds, renewal qualification and 65% economics remain separate. [Evidence](evidence/revenue-funding-20261109/report.md).

**Lean storage cleanup — November 9: PARTIAL; preservation incident.** Removed 19 pinned public model downloads (17.58 GiB) and 7,637 generated WAV paths (44.86 GiB logical); observed free disk space is approximately 76.9 GiB. Two early accepted DJ development auditions and their listening copies were mistakenly included and have not been recovered; further deletion stopped. All 6,968 planned retained audio files pass checksum verification; 18 site and five restoration checks pass. [Results and incident](evidence/lean-cleanup-20261109/report.md).

**Local storage cleanup — November 9: PASS.** Removed 8.37 GiB of audited disposable deployment copies and caches; observed free disk space is approximately 34.3 GiB. All 379,530 retained files and 12,090 inventoried audio files are unchanged; 18 focused local checks pass. Source, credentials, worktrees, models, signed releases and unique evidence remain. [Evidence](evidence/storage-cleanup-20261109/report.md).

**Final controllable-work audit — November 9: PASS, deployed.** Source `2b443f5c` fixes monitoring during maintenance, warm-worker upload races and unrecorded worker shutdown, and removes the vulnerable dependency chain. 242 site tests, 16 capacity checks and 15 in-image CPU checks pass; the full dependency audit reports zero known advisories. Protected/public account, catalog, monitor and Chromium/WebKit checks pass; the temporary account is removed. The optional worker image is built but disabled, with no assumed GPU savings. All identified engineering changes in this audit are complete. The $10 allowance is unchanged; measured 65% economics remains an operating-evidence question. [Evidence](evidence/final-audit-20261108/report.md).

**Operating follow-through — November 8: PASS, deployed.** Source `054b8a8c` protects future web Creator collections, discloses the pause, and runs operating alerts through authenticated Vercel cron plus an independent headless timer. The owner-approved test email was delivered; Stripe test-clock renewal/draft protection, 241 site tests and public checkout/webhook/Chromium/WebKit checks pass without a live charge. PosterBoard’s wallpaper state was preserved and reset; 359 seconds of observation plus a second boot show no fresh crash, all 41 apps remain, and real failed-run simulator cleanup passes. The $10 permit is unchanged and unused at final readback. Apple remains WAITING_FOR_REVIEW; measured 65% economics remains PARTIAL. [Evidence](evidence/operations-20261108/report.md).

**Historical initial public web launch — November 8: PASS, live.** Source `8f5701d0` is deployed READY at www.jamloom.com. Ordinary-account $35/month Creator and $20 top-up live checkout sessions, actual Stripe webhook delivery and Chromium/WebKit desktop/phone screens pass without a charge or new GPU run. The owner approved launch despite unqualified economics and a new $10/seven-day allowance: one L4, up to thirteen $0.75 cycles, idle/expiry shutdown, no renewal. Guardian matches; workers are 0/0; all $10 remains. Permit ends November 15 at 10:49:57 p.m. Eastern. New checkouts close on exhausted/expired capacity or stale guardian. Existing renewals require operating-budget follow-through. Old unused review funding is not reused; trials remain unfunded. iOS build 40 remains WAITING_FOR_REVIEW, release MANUAL. [Evidence](evidence/public-launch-20261108/report.md).

**Historical prelaunch checkpoint — 2026-11-08: PASS posted-cost reconciliation; PARTIAL economics; NOT RUN public launch.** Build 40 remains VALID and WAITING_FOR_REVIEW with MANUAL release. Independent endpoint/worker billing totals agree exactly for the DNA/failed-Improvise and review windows; absent worker rows are not automatically delayed bills. Updated 30,000-credit/month, five-year scenarios are Improvise 66.77%, DNA 73.29% and DJ 71.71%; all fail at 10,000 credits/month with the same infrastructure allowance. Full supported-cycle costs/shared allocation/lifetime storage remain unqualified. Workers are 0/0, the guardian is healthy and $6/eight review cycles remain until November 15 at 9:06 p.m. Eastern. Public purchases/generation stay closed. No new compute, charge, deployment or Git push. [Current evidence](evidence/launch-audit-20261108/report.md).

**Historical repricing checkpoint — 2026-11-08: PASS catalog, payment checks and build-40 device checks; PARTIAL release.** Creator is $35/300 monthly and optional top-ups $20/150, with nonexpiring credits and unchanged operation prices. Catalog v3 preserves v2 receipts/proceeds and fails stale economic qualification. 227 site tests, 102 database checks, Stripe sandbox lifecycle, Chromium/WebKit checkout checks, simulator/StoreKit checks, 28 physical-iPhone checks, build/typecheck/audit pass. Build 40 is uploaded/VALID and the replacement five-item bundle is WAITING_FOR_REVIEW with MANUAL release. The reviewer-only backend and USA Apple prices are updated; live Stripe prices remain inactive and public sales/generation/trials remain closed. Real Apple $35/$20 catalog and authenticated purchase-screen checks pass. Both updated review images are COMPLETE; the owner-approved one-column padding preserves every original pixel. The signed release build is restored/running on the iPhone. Full costs and Apple approval still block commercial release. [Evidence](evidence/credit-repricing-20261108/report.md).

**65% margin retained — 2026-11-08: PASS local cost-reduction candidate; PARTIAL release.** The owner chose “Keep 65%; reduce costs first.” Optional voice-model preload overlaps CPU separation while preserving the accepted audio recipe. 102 main checks, 97 isolated-source checks, two Linux process checks and all 37 immutable base inputs pass. The candidate remains disabled/unpublished. Its hypothetical $0.003647 saving alone cannot close the $0.095307 versus $0.07 Improvise planning gap; full costs and Apple approval remain open. Build 39 is WAITING_FOR_REVIEW. No push, deployment or new paid compute. [Evidence](evidence/cost-reduction-20261108/report.md).

**Apple review submitted — 2026-11-08: PASS reviewer flow and bounded repeat preparation; PARTIAL commercial release.** Build 39 and the existing five-item bundle are WAITING_FOR_REVIEW; release remains MANUAL. The owner-authorized review-only backend is live on `30dbe5bb`. One private 38-second song, exact test-credit settlement, authenticated download, automatic idle shutdown and a separately stopped repeat-preparation check pass. Public sales/generation/trials remain disabled. 222 site tests, 34 isolated checks, typecheck and hosted production build pass. Workers are 0/0; the guardian stays active through the finite review window. $1.50 is reserved, leaving $6/eight cycles before November 16 02:06 UTC. Conservative commercial economics and Apple approval remain open; no Git push or public App Store release. [Evidence](evidence/review-phase-20261108/report.md).

**Economics and review authorization — 2026-11-08: PASS reconciliation/tools; PARTIAL release.** Posted DJ resource charges total $0.16 for 20 generated minutes including failed startup; all retained audio hashes pass. Conservative support/hosting/storage allowances do not meet the unchanged catalog target; new Improvise billing remains unposted. Eight focused checks, 222 site tests and TypeScript pass. The owner approved a review-only backend update plus at most $7.50/seven days while commercial qualification continues. The reviewed backend is deployed and its guardian is active; the ordinary reviewer flow is being checked before Apple submission. Public purchases/generation remain disabled. [Evidence](evidence/economic-closure-20261108/report.md).

**Final preparation — 2026-11-08: PASS staged delivery, automatic shutdown and build-39 device checks; PARTIAL release.** Protected candidate `9932696f` delivered one private 44-second Improvise song (136.493 s provider execution), captured ten isolated test credits and shut down automatically. Independent cleanup confirms workers 0/0, no jobs/held credits, three remote objects absent, guardian inactive/restored, and temporary deployments/database removed after private backup. Public deployment is unchanged. 214 site tests and 25 physical-iPhone checks pass (two optional local HTTP skips); signed build 39 is restored/running. Full attributable billing is unposted, operating economics remains unqualified, and funded Apple review/approval plus final activation remain open. The $0.75 permit is consumed; no retry or Git push. Public deployment remains last. [Evidence](evidence/final-preparation-20261108/report.md).

**Release recovery — 2026-11-08: PASS recovered execution, current shutdown checks and local resilience changes; PARTIAL release.** The approved November 2 continuation was already consumed: Music DNA delivered a validated 107-second private song; Improvise failed during a guardian monitoring-error/shutdown sequence and its ten test credits were returned. Current reads confirm workers 0/0, no jobs, guardian inactive/no permit, held generation and build 39 VALID/unsubmitted. One bounded GET retry and privacy-safe guardian diagnostics pass 213 site tests, 38 focused isolated checks, typecheck, production build, bundle audit and harness dry runs. Full attributable costs remain provisional. At this historical checkpoint the new **$0.75 / one Improvise request** plan was prepared but unapproved; its later authorized execution and cleanup are recorded above. [Evidence and next plan](evidence/release-recovery-20261108/report.md).

**Release execution — 2026-11-02: PASS migration, held deployment and build 39; PARTIAL release.** All 34 production migration hashes match after a verified backup/restore. iPhone build 39 is VALID and selected, unsubmitted. The approved $1 capacity check stopped on a readiness regression before either song request; independent cleanup confirms workers 0/0, no jobs/uploads and no credits used. The repair is committed/deployed and passes 208 site tests, 88 database checks, build/typecheck/audit and live route checks. An independent guardian is installed on the existing headless server but disabled. The same-$1 continuation was approved and executed; its recovered result above supersedes the earlier pending-resume handoff. Operating economics, ongoing capacity and final activation remain open. No Git push. [Evidence](evidence/release-execution-20261102/report.md).

**Local completion on main — 2026-11-02: PASS implementation and validation; PARTIAL release.** Explicit song preparation now works across web/mobile web/iPhone with durable operator budgets, one activation attempt, independent watchdog admission, idle/expiry shutdown and configuration-rollback recovery. The feature remains disabled. 208 site tests, 85 isolated database/Academy checks, four SDK bootstrap cases, 23 simulator account tests (two integration skips), build/typecheck/audit and desktop/mobile Chromium/WebKit checks pass. No push, deployment, production migration, paid request or sales/App Review activation. Hosted lifecycle/runtime/economics and final release remain external gates. [Evidence](evidence/local-release-20261102/report.md).

**Release finish — PASS local optimization and merge to main; PARTIAL release.** Identical complete seeded placement order with maintained counters; 21 relevant tests pass. The synthetic 422-option benchmark improves 1.928 s to 0.01675 s on this Mac; hosted impact is NOT RUN. Provider/Apple/Stripe reads confirm zero workers, unsubmitted build 38 and inactive sales. All seven worker branches are integrated, preserving newer main code; 67 merged worker/packaging checks and workflow validation pass. No push/deployment. Capacity lifecycle, full economics and final activation remain open. [Evidence](evidence/release-finish-20261102/report.md).

**Release follow-through — PASS image publication, single Improvise delivery and cleanup; PARTIAL release.** The approved same-$1 resume passed 61 Linux checks and published the byte-verified image. Application pin `c504624b`, build/typechecks/audit and dry runs pass. Exactly one private 43-second song completed: pipeline 119.648 seconds (352 ms headroom), provider execution 120.701 seconds; ten test credits captured, live wallet unchanged. Independent cleanup confirms workers 0/0, no jobs, three remote objects absent and held website restored; current spend $0/hour. Permit consumed. Full attributable billing is unposted, not zero; robust runtime margin, production capacity lifecycle/economics and final activation remain open. [Evidence](evidence/identity-stems-20261101/report.md).

**Improvise additional request — FAIL runtime; PASS cleanup; release PARTIAL.** The approved source `14b9d38a` submitted exactly one 33-second Improvise request: `worker-timeout` after 120.564 seconds, with 19 ms queue delay. All ten test credits released; zero workers/jobs, two remote objects confirmed absent, live wallet unchanged and held website restored. The $1 stage/$3 aggregate permit is consumed; no retry or Music DNA repeat. Actual current billing is unposted, not zero. Music DNA’s previous delivery PASS remains; runtime/cost compatibility, ongoing capacity, full costs and final activation remain open. [Execution](evidence/improvise-runtime-budget-20261101/execution.md).

**4090 configuration repair — PASS local; release PARTIAL.** The approved attempt stopped before any song or upload when our validator rejected Runpod omitting an empty GPU exclusion list. A disabled 0/0 probe reproduced the issue and restored original settings. Cleanup, unchanged wallets and held-site restoration pass. The repair preserves exact hardware/pricing checks; 208 site tests, 20 database checks, four recorded-response replays, typechecks, build, audit and dry runs pass. A fresh-window continuation is prepared within the same aggregate $3 ($1 reserved for the stopped attempt, $2 continuation), pending explicit resume approval. No new GPU, sales or Apple submission. [Evidence](evidence/empty-exclusions-repair-20261101/report.md).

**4090 capacity alternative — PASS local preparation; hosted qualification NOT RUN.** Live catalog reports HIGH RTX 4090 availability versus LOW L4/A5000. A private-only finite profile preserves prices and the accepted model while enforcing tighter cost-compatible deadlines; 207 site tests, 20 database checks, typechecks, build, bundle audit and both dry runs pass. GraphQL exposes $1.0407 in historical aggregate charges but no worker attribution; full costs remain PARTIAL. A new bounded $3/two-request plan is prepared, not approved. No deployment, GPU activation, sales or Apple submission occurred. Reliable operating capacity and final release gates remain open. [Evidence](evidence/release-capacity-audit-20261101/report.md).

**Corrected continuation — FAIL capacity; PASS cleanup.** The owner-approved continuation within the original $3 aggregate is consumed. Corrected source `2465f108` built/deployed and passed private-account, route and expiry checks, but no A5000 worker appeared during 20 minutes of preparation. Zero song requests/uploads or credit holds; independent cleanup confirms endpoint 0/0, no workers/jobs and unchanged wallets. The held website is restored; billing remains provisional. No repeat or sales/App Review activation occurred. Successful hosted delivery, complete costs and remaining review/release gates stay open. [Execution](evidence/readiness-correction-20261101/execution.md).

**A5000 diagnostic — FAIL admission; PASS cleanup and local repair.** The approved two-request/$3 attempt is consumed. One A5000 reached running, but our readiness predicate incorrectly also required the cached-ready count. Stopped before either request; no recording uploaded or credits used. Independent zero-worker cleanup and held website restoration pass. The corrected predicate passes the observed-state regression, 206 site tests, 11 focused checks, 20 disposable-database checks and typecheck; it is not deployed or hosted-qualified. Billing remains provisional. Sales stay closed. [Execution and repair](evidence/one-run-release-20261101/execution.md). A [corrected continuation](evidence/readiness-correction-20261101/hosted-plan.json) is prepared within the original $3 aggregate, and is now APPROVED. The fixed deadline is 2026-11-02 02:36:27.627 UTC plus shutdown; candidate deployment is building, with no new GPU or request yet.

**Continuous release follow-through — PASS local preparation; PARTIAL release.** Preparation reads confirmed build 38 VALID and an unsubmitted manual-release draft, endpoint 0/0 with no work, and low L4 capacity. An explicitly private, finite A5000 diagnostic profile is prepared without widening production hardware or changing prices. 206 tests, typechecks, isolated build, 33-migration read-only check, bundle audit and two dry runs pass. This historical preparation snapshot is superseded by the completed diagnostic above; no sales activation or Apple submission occurred. [Evidence](evidence/one-run-release-20261101/report.md).

**Audio/artifact cleanup — PASS.** Consolidated 5,176 identical audio copies with independent APFS clones, preserving every audio path and byte; removed five additional Git-verified unused deployment snapshots. Available disk space is about 52.2 GB (48.6 GiB), roughly 29.1 GB higher during this pass. Full checksum verification, 18 focused local checks and three listening-page file checks pass. Unique audio, signed releases, evidence, models and open apps remain. [Evidence](evidence/audio-cleanup-20261101/report.md).

**Active-capacity diagnostic — FAIL capacity; PASS cleanup.** The approved $3 attempt is consumed: no running/ready L4 became available within the 20-minute preparation window, so zero generation requests were sent. Provider-managed worker replacements and throttling were observed. Endpoint limits are 0/0, no workers/jobs or test audio remain, both wallets are unchanged, and the fixed public product website is restored. Billing remains provisional; no repeat is authorized. [Evidence](evidence/product-entry-20261101/active-diagnostic-report.md).

**Disk cleanup — PASS.** Removed 7.75 GiB of audited inactive caches and Git-verified deployment duplicates; about 17 GiB was free after that initial pass (previously 4.9 GiB; see the newer audio cleanup above). Source, recordings, models, credentials, release artifacts and open apps are preserved. Focused checks and the active hosted-test harness pass. [Evidence](evidence/disk-cleanup-20261101/report.md).

**Direct product entry — 2026-11-01: PASS deployed; full release PARTIAL.** Music DNA, Improvise, DJ Academy and Singing Academy now open their workspaces anonymously. Sign-in and credits are checked at generation; paid lesson access stays enforced. Improvise recordings and choices survive sign-in locally. 205 site tests, 20 database checks, production build/audit and Chrome/WebKit desktop/phone flows pass. Website source `f3fdfd63` is live; actual Chrome/WebKit anonymous flows pass, and four product URLs plus both free lessons return HTTP 200 without login. Generation and checkout remain held. Hosted lease-expiry recovery is prepared in `2720f8c5` for the next approved diagnostic. Active-worker readiness and finite lease guards are implemented, but no GPU is enabled; a new bounded diagnostic requires approval. Cost qualification and final review/release remain open. [Evidence](evidence/product-entry-20261101/report.md).

**Capacity check resumption — 2026-11-01: FAIL delivery; PASS refund and cleanup.** The owner-approved resumption used the original aggregate $3 cap and deadline. One request was admitted after transient readiness, then expired in queue without model execution. All 20 test credits released; live balance unchanged; zero workers/jobs and remote output absent; held website restored. Billing remains provisional. Permit consumed; no repeat authorized. Reliable capacity, operating economics and final review/release remain open. [Evidence](evidence/capacity-admission-20261101/report.md).

**Cold-start follow-up — 2026-11-01: FAIL qualification; PASS cleanup.** The approved one-request/$3 permit is consumed: the repaired-image German Jazz request expired in queue while L4 capacity was throttled, before model execution. All 20 test credits were released, live balance unchanged, zero workers/jobs and remote test output absent. Held website restored; billing provisional. Readiness admission/recovery fixes pass local backend, Chrome/WebKit and iPhone simulator tests; build 38 archives successfully. The availability fix is deployed with sales/generation held; build 38 is VALID and selected in the unsubmitted review draft. The readiness-first check stopped before submission: provider readiness and deployed availability disagreed. No credits held, independent cleanup and held restoration PASS; subsequent approved resumption failed in queue and was independently cleaned up (see latest status above). [Readiness evidence](evidence/capacity-admission-20261101/report.md). [Evidence](evidence/cold-start-repair-20261101/report.md).

**Language filters and style guidance — 2026-11-01: PASS implementation; PARTIAL release.** Language filtering now covers web song collections and native library/Academy surfaces, including missing metadata, private songs and pagination. Technically valid Music DNA songs with uncertain genre scores deliver once with an honest note; technical/privacy/credit guards remain mandatory. 201 site tests, 30 database checks, production build/audit, Chrome/WebKit and four physical-iPhone checks pass. Native 0.11.0 (37) is VALID and selected in the unsubmitted review draft; the corrected worker image is published and verified. The owner approved one cold-start Music DNA check up to $3; the permit is consumed: the cold-start request expired before rendering. Independent cleanup, full 20-credit release and restored generation holds PASS. The image-layer repair passes 26 worker checks, is published and verified, and adds only 14,564 compressed bytes while preserving all 23 base layers. The new cold-start check also failed before execution; cleanup and full refund pass, and the endpoint is back at 0/0. [Prepared repair](evidence/cold-start-repair-20261101/report.md). No sales activation. Hosted cost/capacity qualification and final App Review/release remain. [Language evidence](evidence/song-language-20261101/report.md); [delivery policy](evidence/style-guidance-20261101/report.md).

**Release completion — 2026-11-01: PARTIAL; deployed generation qualification FAIL.** Apple automatic renewal and duplicate reconciliation PASS. Native 0.11.0 (36) is VALID; all five app/product/group items are READY_FOR_REVIEW in the unsubmitted draft. Deployed Improvise PASS; Music DNA failed its Jazz screen with full test-credit release. The separately approved one-request/$3 diagnostic is consumed: rejection reproduced (one of four windows), exact audio captured privately, and local unchanged-screen analysis agrees. Independent cleanup PASS: zero workers/jobs, remote test audio absent, disposable database removed. Owner accepts this exact take (“it is good”); general screen calibration remains unresolved and existing musical studies remain closed. Twelve focused capture checks and typecheck PASS. Cost/capacity qualification, review funding and final review/release remain. [Diagnostic evidence](evidence/release-completion-20261101/style-diagnostic-report.md).

**Renewal reconciliation — 2026-11-01: PASS local; deployment NOT RUN.** Verified provider payments now record credits even when an unrelated refund or suspension blocks spending. Refunded receipts remain held, subscription delivery serializes with receipt refunds, and duplicate/period isolation holds across Apple and Stripe. All 94 catalog/ledger checks and typecheck pass. Actual signed Apple renewal/refund replay now passes locally; Apple reports unsuccessful HTTP delivery for DID_RENEW, so deployed verification remains open. Music DNA navigation was confirmed to redirect to the tour under the existing coming-soon gate; verified-owner access remains available. [Evidence](evidence/release-followthrough-20261031/report.md).

**Release follow-through — 2026-10-31: PARTIAL.** Public Apple/Stripe delivery, native Creator/Singing receipts, Singing Restore and actual signed refund reconciliation pass with no live grants or charges. The $6 cost diagnostic is consumed: Improvise and Metal pass; German Jazz fails lyric planning. Both stages are independently cleaned up, with zero workers/jobs or remote test objects remaining; provider billing is still pending. The targeted lyric repair passes 79 Python, 23 isolated and six harness checks plus typecheck/dry run; the approved image is published and the separate $3 diagnostic is running, with its worker still initializing. Actual renewal, production cost qualification and final App Review/release work remain. Prices/sales are unchanged. [Current evidence](evidence/release-followthrough-20261031/report.md).

**Apple payment closure — 2026-10-31: PASS physical sandbox purchases/Restore and local HTTP verification; PARTIAL release.** Actual iPhone top-up and Creator purchases, server acknowledgement and Creator Restore pass. Three signed receipt deliveries yield exactly two grants/450 test credits, with wrong-account, forgery and production-wallet isolation checks passing. The owner's IAP key works for sandbox TEST notifications; separate callback routes and missing Vercel Apple variables are prepared. 184 site tests, typecheck, production build and bundle audit pass. Public notification delivery still fails against the undeployed route; real renewal/refund, review completion, native deployed transport and generation economics remain open. Deployment/live sales stay held. [Evidence](evidence/apple-payment-closure-20261031/report.md).

**CI fixture repair — 2026-10-31: PASS local validation; remote rerun NOT RUN.** Fixed the SDK bootstrap fixture to execute the real build lock and added concurrent-build rejection. Corrected Academy queue/watchdog expectations for full failure refunds while checking retained provider costs; updated dispatcher crash recovery to assert one fixed two-credit charge. Both SDK shells, studio preparation, all 325 Academy-job tests and typecheck pass locally. Production behavior, prices, cost guards and release holds are unchanged. [Evidence](evidence/ci-repair-20261031/report.md).

**Launch preparation — 2026-10-31: PASS provider preparation and local checks; PARTIAL release.** Creator live product/price are inactive, the new credit webhook is disabled, and six missing Creator/Singing variables are saved in Vercel without deploying. Apple API access is resolved; both credit products have exact USD prices, English metadata and USA-only availability, but review screenshots and physical sandbox checks remain incomplete. iPhone 0.11.0 (35) archives/exports and passes signing/bundle checks; 182 site tests, typecheck and all 33 migration hashes pass. **FAIL cap compatibility:** the qualification setup permits $0.92/song against $0.07/$0.14 catalog budgets; actual attributable cost qualification is NOT RUN. Prices and safeguards remain unchanged; publication/live sales are held. [Evidence](evidence/launch-preparation-20261031/report.md); [activation handoff](LAUNCH_ACTIVATION.md).

**Pre-push audit — 2026-10-31: PASS scoped repairs and validation.** Corrected private defaults in the library, removed stale privacy-surcharge/public-default copy across web/iOS, and restored authenticated Credits navigation during preview without opening purchases. Updated browser fixtures for the current credit catalog. Production build, 181 site tests, typecheck, bundle audit, Chrome/WebKit public pages/private uploads/credit confirmation/ledger checks and all 33 production migration hashes pass. Live activation and deployed verification remain NOT RUN. [Audit](evidence/prepush-audit-20261031/report.md).

**Product image delivery — 2026-10-31:** Fixed the launch proxy matcher redirecting WebP previews to homepage HTML. All eight tracked preview images now bypass the page gate; payment/private routes remain covered. The added matcher regression fails before the fix and passes afterward; all 180 site tests, typecheck and local desktop/mobile image-decoding checks PASS. Live failure reproduced on www.jamloom.com; this repair is committed for the next push, production verification remains NOT RUN. [Matcher](../apps/site/proxy.ts), [regression](../apps/site/tests/coming-soon.test.ts).

**Interrupted work recovered — 2026-10-31:** Reviewed the pre-existing iOS layout/playback, resumable review and worker archive/diagnostic changes. Fixed retry after partial model installation and failed study packaging; preserved source recordings, owner judgments and original evidence. Current validation and commit scope are in the [recovery audit](evidence/interrupted-work-20261031/report.md). Deferred v1 research and live payment/deployment gates remain unchanged.

**Credit catalog — 2026-10-31: PASS implementation and scoped tests; PARTIAL live activation.** Owner approved web + phone implementation and nonexpiring paid credits everywhere. Creator $15/300 monthly, $10/150 top-ups, 20-credit bounded trial, fixed 10/20/2-per-minute prices, private defaults, full technical-failure refunds, server renewal/duplicate/reversal handling and legacy 15:1 conversion are implemented. Real Stripe sandbox lifecycle, local StoreKit, responsive browser checks and ledger tests pass. Migration 0033 is backed up and applied; 33 hashes match. Measured cost qualification, new Apple provider/device qualification and live activation/deployment remain NOT RUN. [Current system](CREDIT_SYSTEM.md); [evidence](evidence/credit-system-20261031/report.md).

**V1 scope — 2026-10-31:** The owner said “yes defer those and lets work on payment.” Verified scoring for the two produced songs, custom learned-planner training and missing formal measurements are **DEFERRED_FOR_V1**. Produced songs remain ungraded practice, the accepted generator remains in use, and existing results/approvals are preserved without inventing evidence. Improvise and the two-hour DJ qualification remain closed for now. This dated scope decision still defers research; its payment/deployment hold was superseded by the November 8 public launch authorization. [Owner decision](evidence/payment-readiness-20261031/scope.json).

**Payment preparation — PASS scoped checks; activation PARTIAL.** Fixed live credit release gating and reversal matching, completed Pro/Singing environment templates, and added Pro/credit preflight checks. Eleven focused checks, 30 isolated database checks and typecheck pass; 32 production migration hashes match. Singing’s live webhook is prepared and disabled, its price/product remain inactive, and Pro credentials are recovered locally. Existing production endpoints/settings are preserved. Singing deployment variables and deployed delivery verification remain for the release phase. [Current payment work](PAYMENTS_CURRENT.md).

**Owner scope decision — 2026-10-30:** The two-hour AI DJ test is closed for the current scope at the owner’s request ("lets call it done two hour dj test for now"). No further endurance run is required now. Historical technical results remain PARTIAL/FAIL; this decision does not assert a successful two-hour run. Other requirements and the deployment/payment holds are unchanged.

**Earlier local checkpoint — 2026-10-30 (superseded by current targets below).** Local Metal timing PASS: a fresh 60-second original rendered in 18.8 seconds. The DJ opening now preserves its audible intro; real retained-audio playback passes a 35-second successor delay. Fresh two-hour qualification remains incomplete: its next startup hit the unchanged swap-memory guard; all four attempts stopped and independent cleanup passes. Improvise now supports optional generated singing or instrumental arrangements in suitable styles, preserving explicit singer choices and the user sample; local checks pass, new musical acceptance is NOT RUN. Confidence/quiet-bounded source endings and visible save receipts also pass local checks. Actual hands-on/quiet receipts remain absent. Deployment and payments remain held. [Evidence](evidence/local-completion-20261030/report.md).

**Earlier closure checkpoint — 2026-10-30 (historical campaign results):** [Completed work and exact remaining gates](UNFINISHED_CURRENT.md). Three strategies × three seeds × 23 recorded sources pass 207 render checks. The owner now allows musically fitting excerpts instead of mandatory full-input replay: six new sketches, 69 selector cases and 20 regressions pass; [audition](http://127.0.0.1:8777/excerpts-flow/) awaits listening. The accepted bass pilot and frozen study remain intact. The $9 hosted campaign stopped with five successful requests, German Jazz style FAIL and the maximum-reference case NOT RUN; independent cleanup PASS, no workers remain, permit consumed. The owner concept pilot improved from 1/6 to 3/6 and save confirmation is fixed. Actual music judgments, quiet recording, hands-on learning, singing targets, learned-model evidence and sustained AI DJ operation remain open. Website/app release and live payments are HELD.

**Opening timing correction — 2026-10-30:** The owner noticed silence after the selected input. The fixed two-bar empty opening is replaced by a quiet source-derived instrumental response on the next half-beat. In the question examples the measured pause falls from 2.52–3.75 seconds to 0.05–0.26 seconds. Six renders, 20 regressions and desktop/mobile playback checks PASS; musical acceptance remains pending. [Listen](http://127.0.0.1:8777/excerpts-flow/), [evidence](evidence/excerpt-response-timing-20261030/report.md).

# Current completion targets — 2026-11-08

<a id="current-completion-targets--2026-10-30"></a>

<a id="current-completion-targets--2026-10-28"></a>
<a id="current-completion-targets--2026-10-27"></a>

[Latest execution and evidence](CREDIT_SYSTEM.md); [recovered work audit](evidence/interrupted-work-20261031/report.md).

This is the active list. The dated work log below preserves earlier observations;
its historical unchecked items are not a second independent backlog. The current
[product ledger](PRODUCT_COMPLETION.md) and [specification map](spec-coverage.md)
retain the requirements that have not passed, under the owner’s October 30
one-listener specification amendment.

- [x] Adopt both owner-accepted karaoke backings in the local website and native package; record overall acceptance of the fresh four-track DJ set. [Evidence](KARAOKE_ADOPTION.md).
- [x] Build, sign, audit, install and launch iPhone 0.10.4 build 34 with the exact accepted files. Run 168 website tests and isolated account/billing HTTP checks; verify 32 matching production migrations read-only. [Current evidence](evidence/completion-candidate-20261027/validation.json).
- [x] Finish the current phone check: two native server tests pass; UI automation cannot initialize. Restore the signed Release; the owner confirms both karaoke backings play and stop on Community. Archive/audit build 34 locally; no upload. [Evidence](COMPLETION_CANDIDATE.md).
- [x] Preserve sanitized Python file/line diagnostics on nonzero worker exits; verify the exact Afro House archive extraction and bootstrap in a CPU-only Podman mock, including EXIT receipts and both accepted/rejected clock-skew bounds. [Regression](../tests/test_runpod_worker.py); [Afro House evidence](AFRO_HOUSE_QUALITY.md).
- [x] **Local iOS automation:** fixed the iOS 27 Simulator muted-MP3 failure using zero-volume Debug automation. All 22 UI flows pass, including produced-song playback, long playback/interruption and screenshots. StoreKit fixtures pass in their own test host (2/2); the remaining native run passes 51 tests with four explicit opt-in skips. The complete serial smoke script now passes end to end, including unsigned Release compilation and bundle audit. Optional simulator diagnostics timed out after 600 seconds; all result bundles finalized successfully. The initial mixed run and two SwiftUI runtime warnings are preserved; warnings are resolved by the latest focused safe-area-bar validation. Physical follow-through subsequently passed the scoped playback/remaining flows and final microphone retest; Release install/launch receipts survived the restart. [Current evidence](COMPLETION_CURRENT.md).
- [x] Refresh the README entry point with current product and active-task links. [README](../README.md).
- [x] **Repository navigation and source ownership:** mapped all 182 top-level Python/JavaScript/shell commands, their code/documentation callers and functional groups; added a grouped command index and ownership/build map. Confirmed website studio assets are generated from shared sources with explicit navigation and protected-course transforms. Existing command paths and historical evidence remain intact; broad physical relocation is intentionally not performed. [Layout](REPOSITORY_LAYOUT.md), [scripts](../scripts/README.md), [caller map](evidence/completion-closure-20261030/script-callers.json).
- [x] **iOS invalid-frame warnings:** replace the conditional keyboard toolbar with a safe-area editing bar; six focused flows pass with zero runtime warnings, followed by Release compilation and bundle audit. [Evidence](REMAINING_CLOSURE.md).
- [x] **Fresh resumable owner-study preparation:** rebuild the current engine, validate 69 blinded blocks from retained licensed recordings, preserve anonymous candidates and support saved drafts/aggregate CSV export. The owner subsequently rejected this Improvise study overall; preserve the freeze and do not treat it as an accepted baseline. Recorded-silence coverage and a replacement audition remain open. [Study](http://127.0.0.1:8772), [evidence](REMAINING_CLOSURE.md).
- [x] **Requested project cache cleanup:** reclaim about 1.7 GiB from audited inactive Xcode caches; preserve active tests, source, audio, models, release products and evidence. Post-cleanup validation passes. [Audit](evidence/remaining-closure-20261030/cache-cleanup.json).
- [x] **Restart recovery and bounded local rendering:** recover the completed phone tests/install and corrected hosted image, preserve interrupted renders, and add disk/memory/swap/time guards with durable receipts. Five guard tests, two short-phrase tests and four source-led regressions pass. [Recovery](RESTART_RECOVERY.md).
- [x] **Neural Improvise direction and acceptance:** the Music DNA-quality sung question, low/medium/high-energy variants, exact instrumental question and all ten candidates in the two-source review are accepted. Source-preserving selection and optional generated singing are implemented. The expanded gallery preserves 15 complete source groups; its technical coverage is tracked separately from listening. [Evidence](evidence/local-qualification-followthrough-20261030/report.md).
- [x] **Improvise qualification — CLOSED_FOR_NOW_BY_OWNER:** the owner said “call improvise done for now and do 2,3,4.” Preserve 47/69 verified outputs and 15/23 complete source groups; the remaining 22 cases are outside current scope and no further run is requested. This is a scope decision, not an unrun-test PASS. [Decision](evidence/scoring-learning-measurements-20261031/owner-scope.json).
- [x] **Produced-song scoring — DEFERRED_FOR_V1_BY_OWNER:** retain existing work and actual evidence; missing results are not marked PASS. [Decision](evidence/payment-readiness-20261031/scope.json).
- [x] **Organic Afro House generation and stems:** completed the one authorized attempt (004): three five-minute targets, one matched house control and all 20 stems. All 24 WAV hashes, formats, durations and clipping checks pass independently; 25 quieter listening copies are prepared. Rental cleanup is independently confirmed, with zero active instances. Observed charge $0.230203; campaign total $0.296209, subject to delayed billing. The permit is consumed, with no retries. [Receipt](evidence/afro-house-qualification-20261028/gpu-attempt-004.json), [current report](CLOSURE_FOLLOWTHROUGH.md).
- [x] **Organic Afro House owner acceptance:** the sole required listener accepts all three target mixes: “they are all good”. Acceptance is bound to the exact reviewed source hashes. [Owner feedback](evidence/afro-house-qualification-20261028/owner-acceptance-20261030.json).
- [x] **Organic Afro House review request closed by owner:** all three target mixes were accepted, followed by blanket acceptance of the remaining reviews. Exact section timestamps and baseline-preference rankings remain NOT RUN; they are not inferred. The optional local-save editor remains available at [the workspace](http://127.0.0.1:8777/afro-sections/).
- [x] **Hosted Music DNA technical cases:** four Improvise cases and Metal/English passed; the separate German Jazz diagnostic and corrected 5,000-reference request subsequently passed. Independent cleanup passes and all permits remain consumed. The earlier stopped campaign remains historical, and broader local Improvise outputs do not establish hosted parity. [German Jazz and maximum evidence](evidence/full-project-completion-20261030/report.md).
- [x] **Custom learned planner — DEFERRED_FOR_V1_BY_OWNER:** retain existing work and actual evidence; missing results are not marked PASS. [Decision](evidence/payment-readiness-20261031/scope.json).
- [x] **Formal measurements — DEFERRED_FOR_V1_BY_OWNER:** retain existing work and actual evidence; missing results are not marked PASS. [Decision](evidence/payment-readiness-20261031/scope.json).
- [x] **Payment preparation and corrections — PASS:** 41 focused/database checks, typecheck and current provider/database readback; new Singing webhook disabled, existing endpoints preserved, no charge or deployment. [Report](PAYMENTS_CURRENT.md).
- [x] **Final private hosted lifecycle — PASS:** one approved Improvise delivery, authenticated private download, credit settlement, automatic idle shutdown and independent cleanup; no generation retry. [Evidence](evidence/final-preparation-20261108/report.md).
- [x] **Build 39 physical follow-through — PASS scoped checks:** 25 tests pass on iPhone 14 Pro with two local HTTP harness skips; signed Release restored and launched. [Receipt](evidence/final-preparation-20261108/physical-device.json).
- [x] **Final release preparation — PASS:** current schema/provider reads and reviewer instructions are prepared; the owner subsequently approved the bounded seven-day/$7.50 review phase. [Evidence](evidence/final-preparation-20261108/report.md).
- [ ] **Operating economics — PARTIAL:** owner retains 65% and approved $35/300 monthly plus $20/150 top-ups. At 30,000 redeemed credits/month, conservative planning passes for Improvise (66.77%) and DJ (71.71%); at 10,000 it fails, using posted staging/DJ charges and allowances. Endpoint/worker posted totals now reconcile for the DNA/failed and review windows. Complete supported-cycle economics, low-volume infrastructure allocation and lifetime storage remain unqualified; the current evidence is [final audit and funding plan](evidence/final-audit-20261108/report.md). The optional preload image is built and CPU-verified, remains disabled pending a separately authorized GPU comparison, and contributes no assumed savings. [Current costs](evidence/credit-repricing-20261108/report.md).
- [x] **Apple submission and funded review access — PASS:** replacement five-item bundle and build 40 are WAITING_FOR_REVIEW; manual release retained. New $35/$20 metadata, actual StoreKit offers, physical purchase-screen checks and processed review images pass. The old review allowance is retired. Public customers and review accounts share the new $10/seven-day permit; no old balance is reused. [Current evidence](evidence/credit-repricing-20261108/report.md).
- [x] **Public web launch — PASS:** ordinary live Creator/top-up checkout, bounded public song capacity, actual Stripe delivery and public browser checks pass under the owner-approved $10/seven-day economic exception. [Evidence](evidence/public-launch-20261108/report.md).
- [x] **Web renewal protection and operating alerts — PASS deployed:** indefinite future collection pause, no automatic catch-up charges, first-payment/credit recovery preserved, test-clock and live ordinary-account checks pass. Both scheduled monitors have been observed and the authenticated endpoint passes; and the owner-approved email test is delivered. [Evidence](evidence/operations-20261108/report.md).
- [x] **Final operating/security audit — PASS deployed:** maintenance recovery, warm joins, orphan shutdown, patched dependency, hosted checks and CPU image preparation complete. [Evidence](evidence/final-audit-20261108/report.md).
- [x] **PosterBoard and simulator cleanup — PASS scoped repair:** wallpaper-only state backup/reset, all 41 installed apps preserved, 359-second observation and second boot without a new crash; test wrapper shuts down only its own simulator even after failed/interrupted tests. Simulator is shut down. [Evidence](evidence/operations-20261108/report.md).
- [ ] **iOS release / continuing operations — PARTIAL:** Apple approval and manual distribution remain open; Stripe renewal pauses do not pause Apple subscriptions. Confirm native operating funding before release. Review/renew the operating budget before November 15 at 10:49 p.m. Eastern; no automatic permit renewal. Complete measured 65% qualification separately. The owner retains Git-push control.

**Release gates still open:** measured operating economics and Apple approval/manual iOS release. Public web sales and bounded generation are already live under the explicit launch exception. Continuing funding needs a new owner-approved permit; renewal protection and delivered operating alerts are deployed. **Excluded/deferred:** physical
iPad and unavailable hardware; optional chart-song catalogue requires permissions
and usable assets under the no-purchase rule. None is silently marked PASS.

## Historical work log

## Initial hosted worker rights review — 2026-10-27 (superseded by DNA-only follow-through below)

**PASS** 14 worker-boundary tests on isolated commit [`0c46bc2`](https://github.com/sariserhan/jamloom/commit/0c46bc21ac1eee18aaa2b6ae14fee0ca30acd6ac). **PARTIAL** hosted readiness: workflow [40573167871](https://github.com/sariserhan/jamloom/actions/runs/40573167871) was cancelled during Docker image build before the immutable-digest step after review found `prepare_models.finish()` downloads the HDEMUCS checkpoint whose commercial permission is unestablished ([upstream note](https://github.com/facebookresearch/demucs/issues/327)). Live read-only preflight confirms zero workers and jobs on the old image ([snapshot](evidence/hosted-worker-rights-20261027/provider-preflight.json)). The $1 RunPod cap is unused; no endpoint or worker settings changed and no hosted job ran. Do not retry image publication until the restricted checkpoint is removed/replaced or its applicable rights are established.

## DNA-only worker smoke attempt — 2026-10-27

**PASS** 16 DNA-only worker-boundary tests, image build and endpoint-template update. **FAIL** single startup Music DNA request at `composing-exit-1`; the worker initialized after 314 seconds, then ran 59 seconds before failing. Trial cleanup passed: one staged object removed, disposable database dropped, endpoint returned to 0/0, and no jobs/workers remained. Provider billing API returned empty arrays both before and after; configured timing implies an estimated $0.372, but final charge is unconfirmed. Provider status exposes only the sanitized failure stage; the job logs endpoint returned 404, so root cause is unknown. No automatic retry. The Improvise route is rejected by the worker and excluded from the image while separator rights remain unresolved. [Report](evidence/hosted-worker-rights-20261027/startup-smoke.md), [trial receipt](evidence/song-finish/startup/2026-10-27T20-19-50.236Z/trial-result.json), [worker build](https://github.com/sariserhan/jamloom/actions/runs/40574921962).

## Accepted karaoke and local DJ review — 2026-10-27

**PASS owner karaoke acceptance and overall DJ review; PASS local replacement/checks.** [Report](KARAOKE_ADOPTION.md).

- [x] Record “Both new backings sound good”; replace both local course karaoke MP3s with the exact accepted Spleeter candidates. Original singer recordings, lyrics, progress and $39 once remain unchanged.
- [x] Record “yes” as overall acceptance of the four fresh DJ clips/set, without inventing individual rankings or a separately confirmed natural-vocal assessment.
- [x] Verify all six file hashes through localhost HTTP and prepared iPhone assets; pass protected recording/range/access tests, shared bundle audit and both-browser playback/seek/repeat/synthetic-microphone/cancellation checks. Fix the test's immediate-frame assertion race without relaxing its threshold.
- [x] Move the research-only Spleeter license notice into its own provenance folder so it does not break the public-bundle allowlist; preserve initial failed packaging/test evidence.
- [ ] Verify actual sung words/notes before scoring; complete broader independent musical and fresh hosted/provider gates. Updated assets are prepared for iPhone but not installed in a new signed build. No push, deployment, paid compute or live-sales activation.

## Karaoke replacement and local DJ completion — 2026-10-27

**PASS local separation/generation and scoped checks; PARTIAL overall, listening/target/hosted gates open.** [Evidence and exact limitations](LOCAL_AUDIO_COMPLETION.md).

- [x] Run the checksum-pinned MIT-published Spleeter model on both accepted originals in an isolated Mac runtime; retain dependency overrides/pip-check failures, exact stems, memory/time measurements and eight-player comparison. Existing accepted course backings remain unchanged pending listening.
- [x] Prepare source-bound word/pitch candidates with a seekable local review, explicitly unverified and unscored; pass both-browser playback/seek/highlight and no-microphone checks.
- [x] Generate four fresh local sixty-second DJ originals through the shared pinned singer engine, using new seeds and one requested short musical-vocal opportunity. Preserve the memory-stopped attempt; no lowered guard or paid compute.
- [x] Capture all four tracks through the actual player: 166.38 seconds, three AI moves, three handoffs, no playback pause/error and no silence >=250 ms at -50 dB. Pass both-browser five-player seek/playback/layout checks; listening pending.
- [x] Limit cloud trial dispatch to worker bounds and require verified audio before advancing; stop on failed/cancelled requests or repeated polling errors. Pass 168 site tests, TypeScript, 19 Python checks and two dry runs. Read-only endpoint snapshot confirms zero worker limits and older restored image.
- [ ] Accept or reject replacement karaoke/new DJ candidates; verify actual sung words/notes before scoring; complete fresh hosted musical/capacity and independent/provider gates. No old paid permit reuse, push, deployment, iPad claim or live-sales activation.

## Produced-song startup and rights follow-through — 2026-10-27

**PASS recovery/build/install; PARTIAL overall completion; commercial separator adoption BLOCKED.** [Current evidence and limitations](SINGING_STARTUP_FOLLOWUP.md).

- [x] Extend the shared singer/karaoke startup deadline through media playback; close capture and restore retry on timeout, reject late completion, and clear the previous pitch trace.
- [x] Pass both-browser playback/accessibility/synthetic-input and stalled-start recovery checks, four shared recording tests, fifteen Python tests, native packaging and signed build 33 audit/install/launch. Build-32 owner acceptance remains separate from new-build physical evidence.
- [x] Retain timestamped vocal-transcription candidates without promoting misheard words to grades/highlights. Record the Demucs weight restriction and the free Spleeter candidate's actual dependency-resolution failure; no new package/model installed.
- [ ] Hand-verify sung word/note targets before scoring. Qualify the Spleeter worker image and obtain separate authorization before publishing or changing the hosted endpoint; close the remaining musical/hosted/independent/provider gates. Preserve unavailable-iPad exclusion and no-publication/no-new-spend boundaries.

## Recorded singer and karaoke practice — 2026-10-27

**PASS local implementation/checks; PARTIAL exact-song scoring and overall completion.** [Report and remaining gates](SINGING_PRODUCED_PRACTICE.md).

- [x] Integrate both owner-accepted two-minute originals into the website Academy and native Sing catalogue, with the exact singer/karaoke recordings, live microphone pitch, seek/pause, repeatable passages and original lyric sheets. Preserve all existing graded lessons/progress and $39 once.
- [x] Protect server audio/lyrics with existing course access, verify packaged hashes, exclude recordings from public/offline assets, and add bounded native byte ranges for seeking. No new engine or dependency.
- [x] Pass 166 site tests, 25 singing tests, 43 Python checks, protected-media checks, TypeScript/build/bundle audit and both-browser desktop/mobile playback, synthetic-microphone, accessibility and cancellation checks.
- [x] Sign, audit and install iPhone 0.10.4 build 32. Keep physical UI results separate from installation and browser evidence.
- [x] Record the owner’s direct Long Way Home check on build 32: “Playback, microphone and stopping work.” Physical playback, visible microphone pitch and stopping on Community pass; the automated UI-runner timeout remains separate.
- [ ] Verify actual sung words, note targets and timing before awarding scores or highlighting lyrics for these recordings. The stronger local ASR still hallucinates repeats; open practice does not change completion records.
- [ ] Retain broader fresh musical/capacity/hosted qualification, independent participants, rights/provider evidence and deferred hardware as open gates. No push, deployment, paid compute or live-sales activation.

## Original sung songs on the Mac GPU — 2026-10-27

**PASS local generation, playback and owner musical acceptance; PARTIAL Academy integration.** [Exact results and limits](SINGING_ORIGINAL_PRODUCTION.md).

- [x] Author two original full-length songs in melodic deep-house and Eurodance directions, without hit-song lyrics, melody, recordings or artist voices. Preserve the rejected piano drafts and existing course.
- [x] Generate both 120-second performances on the M5 Metal GPU using the installed pinned Music DNA singer. No rental, model download or paid licence. Retain two memory-stopped attempts; opt-in smaller PyTorch Metal decode succeeds in 54.44/48.42 seconds without lowering the memory floor.
- [x] Derive matching karaoke backings from each same performance; preserve source/stem hashes and shared gain. Forty-one Python checks and Chromium/WebKit desktop/mobile playback, seeking, lyrics and one-player checks pass. [Local audition](http://localhost:8766/singing-originals/review/).
- [x] Record the owner’s acceptance of both new song/karaoke previews: “yes these are good”; reverify both source and all four listening-file hashes.
- [ ] Verify actual words and note/timing targets before integration into scored lessons. Automatic tiny-ASR results recover only portions and do not qualify fidelity. Existing course, progress and $39 price remain unchanged; no publication.

## Non-release completion and musical review — 2026-10-27

**PARTIAL overall; website/phone releases excluded.** [Current work and exact limits](NONRELEASE_COMPLETION.md).

- [x] Measure the owner's built-in Mac speaker/microphone route: five matching probes at **54.5 ms**; retain the exact scalar result. Ten Chromium/WebKit diagnostic cases and two correlation checks pass. Display latency, other routes and singing accuracy are separate.
- [x] Compare independent MPM pitch detection and a longer YIN window against real labelled recordings without changing acceptance thresholds. Both regress; keep the current detector. Entry/exit DJ-grid analysis also gives no adoption benefit (4/18 beat handoffs before and after).
- [x] Implement and test the pinned house/tech-house/techno base/turbo matrix. Execute the explicitly approved $3 attempt: **FAIL during package setup, zero audio outputs**, deletion independently confirmed, zero rentals, latest observed debit $0.02671 (not final invoice). Permit consumed; no replacements. Reduce future package overhead and retain numeric startup exits; fresh provider retest remains NOT RUN.
- [x] Record the owner's rejection of all four added singing arrangements as childlike/basic/boring. Prepare two original melody/lyrics/rhythm/backing revisions with the existing instrument engine; preserve the shared course and earlier rejected audio. Full lyrics, all registers/sections, grading, render/decode and two-browser review checks pass.
- [x] Record rejection of both revised drafts: the piano-led production remains boring. Do not promote either candidate.
- [ ] Produce and qualify one fully produced original song with natural sung demonstration, matching instrumental, full lyric/pitch timing and audible section development before expanding the catalogue. Use the supplied deep-house reference for direction only; recording/composition reuse rights are unverified. Natural sung guides and broad musical/analysis quality remain open.
- [ ] Keep independent listener/novice studies, no-cost popular-song permissions/assets, hosted genre/language/5,000-favorite generation, fresh sustained capacity and deployment-dependent payment checks open. Physical iPad and deferred hardware remain excluded/deferred. Do not reopen already-passed local Stripe/Apple sandbox or published Mac companion distribution checks.

## Cross-product improvement pass — 2026-10-27

**PASS scoped local implementation and checks; PARTIAL overall readiness; publication HELD.** [Report](PRODUCT_IMPROVEMENTS.md).

- [x] Add an optional singing starting-register check, explicit octave advice and correct weakest-section names without changing pitch gates or grades; retain twelve songs, twelve warm-ups and $39 once.
- [x] Add current-session DJ Academy practice suggestions and public-only Community discovery using favorites and explicitly permitted rating preferences. No private-track exposure or new polling.
- [x] Show server-confirmed released credit reservations and safer reconnect guidance in Improvise/Music DNA.
- [x] Fix the empty Local Remixes introduction after short clean calls; actual fixture rendering reduces longest opening silence from 4.00 to 0.48 seconds while retaining source/body events.
- [x] Deliver eight lossless product previews with 40.15% fewer bytes and identical decoded pixels.
- [x] Pass 166 site tests, 44 shared audio checks, 26 isolated database tests, 20 CTest suites, TypeScript/build and scoped Chromium/WebKit checks.
- [x] Sign/audit/install iPhone 0.10.3 build 31; all three physical Community/Singing checks pass. Release reinstalled after testing; automatic relaunch blocked by the phone relocking. No upload or new archive/export.
- [x] Verify 32 matching migration hashes and inactive USD39 Stripe price read-only. AI DJ ordering study gives only 4→5 of 18 measured-beat handoffs; no runtime adoption or quality claim.
- [ ] Complete fresh music/vocal/capacity and hosted genre/language/5,000-favorite qualification, broader singing/listening evidence, natural sung guides and provider/reviewer gates. No new GPU permit; physical iPad excluded. Preserve deployment/sales hold.

## No-license-fee singing catalogue — 2026-10-27

**PASS local catalogue and controlled checks; human quality/physical install NOT RUN; publication HELD.** [Report](SINGING_FREE_CATALOGUE.md).

- [x] Grow Singing Academy to twelve songs: two new originals, Frère Jacques and Ode to Joy with new English practice lyrics; preserve twelve warm-ups and $39 once.
- [x] Keep whole words highlighted across multiple notes and correct section harmony; preserve all eight existing songs exactly across 80 event comparisons.
- [x] Retain source hashes, separate rights records and bundled notices. Record Tency’s paid master offer; composition clearance and the six chart hits remain held. Prepare artist/Tency enquiries without sending or purchasing.
- [x] Pass 24 audio/offline tests, 165 site tests, two local course-access/payment-fixture checks, TypeScript/build, four real WASM/MP3 renders and Chromium/WebKit playback, lyrics, grading, progress and accessibility checks. Prepare shared native assets.
- [ ] Listen to the new arrangements and qualify them with a real singer; install/test the updated native catalogue. Independent artist agreements and modern-song composition permissions are not yet obtained. No publication or live-sales change.

## AI DJ public discovery — 2026-10-27

**PASS local marketing; PARTIAL overall product readiness; publication HELD.** [Report](AI_DJ_MARKETING.md).

- [x] Add AI DJ to the shared homepage hero/product chapter, desktop/mobile navigation, Start, Tour and coming-soon catalogue, with a captured image of the actual deck.
- [x] Provide an anonymous public overview, clear development status, public-set links, privacy/credit explanations and search/social metadata; preserve beta/private/paid-generation restrictions.
- [x] Pass 165 site tests, TypeScript/build, eight Chromium/WebKit viewport checks and automated overview accessibility scans. Retain reproducible evidence and local preview at http://127.0.0.1:3010.
- [ ] Keep deployment and sales held; broader musical quality, capacity, physical and external permission/reviewer gates remain open. This marketing pass does not close them.

## Release preparation and real Apple sandbox — 2026-10-27

**PASS scoped completion; PARTIAL all-product readiness; publication HELD.** [Current report](RELEASE_PREPARATION.md).

- [x] Back up and restore the authorized database in an isolated PostgreSQL 18 rehearsal, then apply migrations 0031/0032. All 32 hashes match and checked customer data is unchanged.
- [x] Archive/export build 29 and pass three actual iPhone Community/Singing checks. Correct the obsolete sandbox app-receipt prerequisite with verified development-signing and exact-host safeguards.
- [x] Complete genuine Apple sandbox credit and USD39 course purchases, independent server verification, authenticated local HTTP delivery, wrong-account/forgery rejection and duplicate protection. Course Restore and restored-receipt replay pass.
- [x] Correct native privacy copy to match public/private cloud behavior; archive, sign, export and install final build 30. Retain build-29 physical evidence separately.
- [x] Prepare an inactive USD39 one-time Stripe Singing product/price; preserve existing DJ Academy/Pro/provider settings and keep checkout closed.
- [ ] Retain genuine refund notifications, deployed/native receipt delivery, credit review metadata and reviewer access as separate open gates. No app upload/submission.
- [ ] Finish broader music/vocal quality, fresh capacity and hosted style/language/5,000-favorite qualification under a new concrete compute approval. Existing permits are consumed; the eight-beat overlap experiment remains unadopted.
- [ ] Keep broader singing/physical latency, unavailable independent listeners and popular-song permissions/assets open. Physical iPad is excluded by owner.

## Website follow-through — 2026-10-27

**PASS scoped local fixes; PARTIAL overall readiness; publication HELD.** [Report](WEB_FOLLOWUP.md), [evidence](evidence/web-followup-20261027/validation.json).

- [x] Coalesce concurrent site-settings reads without extending the five-second cache; protect newer admin invalidations from older responses.
- [x] Stop homepage waveform rendering while idle/offscreen without stopping audio; Chromium/WebKit verify play, pause, cue and mixer controls.
- [x] Bound legacy Music DNA catalogue enrichment to twelve searches/eight seconds; retain all 5,000 favorites and preserve confirmed quote/retry identity. Private visibility requires a new quote.
- [x] Give measured pitch/timing/missing-input singing feedback without loosening grades; retain USD39 once.
- [x] Audit twenty retained AI DJ originals/eighteen pairings and render three isolated before/after overlap candidates through the actual mixer. Owner reports no perceived difference; no improvement established, so the shipping planner remains unchanged.
- [x] Pass 164 site tests, 21 singing tests, 44 Python checks, TypeScript/build and scoped Chromium/WebKit checks; keep field performance, physical singing and hosted quality separate.
- [x] Prepare a read-only configuration/migration preflight and rollback notes. Thirty applied hashes match; migrations 0031/0032 and live Stripe configuration remain release gates.
- [x] Record overlap listening: owner hears no difference. Do not adopt this candidate or count it as a musical improvement.
- [ ] Improve track energy/arrangement continuity; qualify fresh short singing, hosted style/language/5,000-favorite generation, sustained capacity/cost and broader real singing accuracy. Previous GPU permits remain consumed.
- [ ] Keep deployment, production schema changes, live sales and Apple publication held in this pass. Local preview: http://127.0.0.1:3010. No phone rebuild; physical iPad remains excluded by owner.

## Centered singing analysis and real Apple catalogue — 2026-10-27

**PASS scoped checks; PARTIAL overall readiness.** [Results and reproducible evidence](SINGING_DIFFERENCE.md). New scale recordings improve from 77.48% to 79.88% within 50 cents including misses, with about 19.5% less detector CPU; inspected vocadito falls 0.23 percentage points, and some missed/false detections remain. Twenty singing checks, three bounded-downloader checks and Chromium/WebKit pass. This is not independent-singer or physical-latency qualification.

- [x] Center equal-length pitch comparisons without changing the gate or adding an engine; freeze and measure 38 new recordings, quarantining two invalid timelines.
- [x] Complete required Xcode first launch and retrieve all four real Apple products at correct prices. Optional SDK/runtime downloads are deselected due to disk limits.
- [x] Archive, sign, audit and locally export 0.10.2 build 28; preserve release artifacts and keep publication held. Install and launch successfully after unlock; remove 6.65 GiB of inactive regenerable caches (15.53 GiB now free).
- [x] Prepare opt-in physical sandbox receipt and disposable local-ledger checks; reject a forged receipt in rehearsal and remove both temporary databases.
- [ ] Actual sandbox receipt attempt timed out after three minutes without verified receipt evidence. Purchase/server/restore/refund and credit metadata remain unqualified.
- [ ] Complete physical build-28 lifecycle evidence; earlier build-27 passes do not qualify this build. Singing accuracy, broad musical quality, independent listeners and supplier rights remain open. Physical iPad excluded by owner.

## New singing evaluation and Apple catalogue isolation — 2026-10-27

**PASS scoped checks; PARTIAL overall completion.** [Singing results](SINGING_HOLDOUT.md), [Apple diagnostic](APPLE_CATALOGUE_DIAGNOSTIC.md). Physical iPad work is excluded from this pass at the owner's request; its evidence remains NOT RUN.

- [x] Freeze and evaluate 37 new vowel-scale recordings from 19 singers with the actual app detector/gate; two fail timeline integrity. The 35 eligible recordings/18 singers score 73.71% within 50 cents including misses. Preserve every result and licensing/hash evidence; do not label this complete singing accuracy.
- [x] Bound dataset acquisition to selected archive ranges; two downloader regressions pass. Correct the older benchmark to use the production quiet-signal gate.
- [x] Remove ordinary-launch local StoreKit configuration; three explicit local purchase tests still pass. Distinguish catalogue checks from provider receipt validation; Release audit excludes the debug probe.
- [x] Superseded catalogue blocker: normal Xcode IDE launch now returns all four real products; see the newer evidence above. Provider receipt/restore/refund qualification remains open.
- [ ] Retain broader musical quality, live singing/physical latency, independent listeners and supplier permissions as open evidence gates. No new GPU permit is inferred from earlier consumed trials.
- [ ] Keep push, deployment, app submission and sales activation held.

## Specification closure and build 27 — 2026-10-27

**PASS scoped local work; PARTIAL complete specification.** [Closure report](SPEC_CLOSURE.md), [current requirement map](spec-coverage.md), [all-product ledger](PRODUCT_COMPLETION.md). Earlier dated checkboxes retain history and are not an additive backlog.

- [x] Fix competing studio build writes and preserve unchanged native resource paths; two regressions pass in CTest. Final package audit passes after retaining the failed initial archive.
- [x] Archive, sign, export, install and restore iPhone 0.10.2 build 27; three actual iPhone checks pass for Community request ordering, language/Favorites and Singing lifecycle.
- [x] Pass three local StoreKit checks (one real-Apple test skipped) and actual native HTTP account/profile/rating save-read-delete against disposable local Postgres.
- [x] Verify existing blind packet hashes/blank forms and refresh Apple draft product inventory read-only; reconcile obsolete spec/status descriptions.
- [ ] Independent blinded quality review: owner cannot arrange listeners yet. Retain M1, current-model quality and cleared expert-label requirements.
- [ ] Complete Apple credit metadata/reviewer access and provider-signed sandbox payment chain; physical latency/iPad/cue/MIDI, broader DJ/voice quality/capacity and popular-song rights remain open.
- [ ] Publish only after the owner lifts the hold. No new paid compute, app upload/submission or live-sales change.

## Cross-product maintenance — 2026-10-27

**PASS scoped fixes; PARTIAL overall readiness.** [Current report](PRODUCT_MAINTENANCE.md); [all-product ledger](PRODUCT_COMPLETION.md).

- [x] Prevent older iPhone Community/Favorites responses from overwriting the current collection or newer sync status; delayed-response regression reproduced before the fix.
- [x] Keep stale website playback failures out of the current song; clear errors after successful native Play and keep cross-product song identities distinct.
- [x] Fix direct Report a bug hydration under strict CSP; prevent pre-hydration GET submission, bound stalled requests and retain drafts through failures.
- [x] Pass 160 website tests, production build/TypeScript, Chromium/WebKit recovery and real local bug-to-admin/ratings tests; 19 native tests pass, two live-HTTP tests explicitly skipped.
- [x] Reconcile build-26, $39 course-payment/access and Apple draft evidence in the current product ledger.
- [x] Package/install the new native source fix in build 27 and pass three scoped physical checks; separate payment/music/licensing gates and publication hold remain open.

## Vocal onset follow-through — 2026-10-27

**PASS technical; vocal quality remains unqualified.** [Report](DJ_VOCAL_BOUNDARIES.md).

- [x] Preserve the opening attack and align measured sound onset to the worker beat grid; keep pre-roll and the whole cue inside supported bounds.
- [x] Reject unsupported onset offsets without another paid request; preserve existing browser cue format and timing tolerance.
- [x] Pass 37 Python checks plus independent browser-analysis/FX contract checks in Node. A synthetic probe on retained backing improves from 18.02 ms grid error to zero sample-offset error.
- [ ] Qualify natural sung phrases, source/target tempo and harmonic fit with fresh outputs and listening. No new GPU spending or deployment.

## Vocal boundary and backing preservation — 2026-10-27

**PASS technical; musical acceptance remains FAIL for the retained candidate.** [Report](DJ_VOCAL_BOUNDARIES.md).

- [x] Require observed leading quiet before selecting a generated phrase; reject clipped file starts without extra generation or retries.
- [x] Preserve backing level in silent vocal padding, with bounded smooth duck/release around active sound.
- [x] Pass 34 selector/mixer/study/worker checks and render a six-second before/after on retained Jamloom audio. Keep the rejected voice out of production.
- [ ] Qualify natural complete singing and syllable/tempo/harmonic fit on fresh outputs; signal checks and this diagnostic are not listener approval.
- [ ] Keep publication and new paid compute held.

## Retained vocal review — 2026-10-27

- [x] Record owner rejection: “Voice or timing needs work.” Preserve the reviewed audio; rendering checks do not establish musical acceptance.
- [x] Measure the original crop boundary: source is nonquiet at the start. Crop-start beat alignment does not verify syllable timing, tempo or harmonic compatibility. [Evidence](evidence/final-gates-20261026/retained-vocal-owner-review.json).
- [ ] Qualify natural, complete short singing and musical placement; this candidate remains rejected and outside production. No new paid compute or deployment.

## Final-gate follow-through — 2026-10-26

**PARTIAL overall; publication held.** [Current report](FINAL_GATES.md) records completed draft/provider work and the remaining external gates.

- [x] Verify all 222 live public song audio headers and one full hash per product; no production writes.
- [x] Exercise 400 local DJ starts in forty-request rounds: two slots, intact rejected balances, idempotent retries and refunds; fake provider only.
- [x] Create the exact USD39 Singing non-consumable draft, English metadata and USA-only product availability; process a genuine course review screenshot successfully. No submission or live activation.
- [x] Add a real-Apple catalogue preflight that refuses Xcode receipts; retain the observed Xcode environment failure instead of claiming sandbox success.
- [x] Prepare one bounded retained-vocal audition using the existing mixer and timing checks; fresh vocal consistency remains open.
- [x] Restore and launch the exact prepared Release build26 on the physical phone.
- [ ] Complete credit review screenshots, reviewer access and real Apple sandbox purchase/restore/refund delivery against the matching server.
- [ ] Measure physical singing latency and broader rooms/devices; qualify sustained fresh DJ generation and reliable brief singing.
- [ ] Obtain Tency permissions/assets; owner confirms no reply. No license purchase authorized.
- [ ] Publish only after the owner lifts the release hold.

## Completion follow-up — 2026-10-26

**PARTIAL overall; no publication.** [Current follow-up](COMPLETION_FOLLOWUP.md) closes Singing test payments/access and deletion qualification while retaining external release gates.

- [x] Qualify real Stripe test-mode $39 course purchase, signed receipt, access, refunds, delayed grant and win/loss disputes; archive disposable provider products.
- [x] Keep paid lyrics/scores out of public client assets; authorize content and lesson routes while preserving the held-sales free preview.
- [x] Add Apple course receipt/refund handling and native purchase/restore with course/credit/account isolation; pass local StoreKit tests.
- [x] Qualify real disposable R2 deletion and 1,000-track operator recovery after a mid-delete interruption; preserve unrelated content.
- [x] Reconnect iPhone 14 Pro, pass physical Singing demo/tab cleanup and Community playback controls, then install/launch the exact prepared Release build 26.
- [x] Pass the uninterrupted physical language/favorites filter check; restore and launch Release build 26. Retain failed attempts and separate fixture playback from live catalogue evidence.
- [ ] Complete Apple metadata/reviewer setup and real sandbox/server delivery; keep paid flags closed.
- [ ] Retain physical singing latency, broader musical quality/capacity and popular-song rights as unclosed evidence gates; no fresh GPU authorization is inferred.
- [ ] Publish only after a later explicit instruction.

## Local release readiness and Singing Academy $39 — 2026-10-26

**PARTIAL overall; publication explicitly held.** [Current readiness report](LOCAL_RELEASE_READINESS.md) distinguishes the tested local candidate from paid and licensed release gates.

- [x] Set Singing Academy to $39 USD one-time across web pricing and the phone course screen; retain the free preview and unchanged DJ Academy/Pro prices.
- [x] Extend existing course checkout/receipts with product and amount isolation, signed webhook/replay handling, refunds and disputes; no live sales activation.
- [x] Implement account-deletion fulfillment with recent admin sign-in, worker/upload waits, resumable storage cleanup, financial tombstones and deletion audit; test only isolated accounts.
- [x] Add reviewed local-only migrations, guard suspended audio writes and remove password-reset records during deletion.
- [x] Prepare signed iPhone build 25 locally; preserve build 24's separate physical and Apple evidence.
- [x] Pass 246 unique automated checks, final isolated build/bundle audit and Chromium/WebKit product, admin, feedback and HTTP checks; export and independently audit the local IPA.
- [x] Load collapsed rating panels only on first opening; verify zero hidden reads, one opening read and preserved drafts/save/reload/delete.
- [ ] Qualify new Singing provider payments, complete paid course enforcement/native purchase restore, and real Apple receipt/reviewer/product gates before sales.
- [ ] Close substantive music quality/capacity, labelled singing accuracy/physical latency and popular-song permissions/assets. No new GPU spending or licensing purchase authorized.
- [ ] Publish only after a later explicit instruction. No push, deployment, hosted migration, live activation or App Store upload/submission in this pass.

## Current release closure — 2026-10-26

**PARTIAL overall.** [Current report](RELEASE_CLOSURE.md) records the new evidence without overwriting earlier failed attempts. Website remains local; App Store preparation is not public release.

- [x] Record real same-stream microphone silence: 493 live and 115 encoded frames, zero false pitch in both; retain earlier contradictory evidence.
- [x] Add simultaneous local live/encoded measurement; Chromium/WebKit capture, clear, denial and reuse pass. The subsequent four-phase owner check fails (48.32% declared-quiet detections, 34.93% sustained-note detections); paired 30-second diagnostic now passes Chromium/WebKit controlled checks. The owner stayed quiet throughout the paired recording: silence passes both paths; singing was not performed in that capture.
- [x] Execute the approved $6 DJ attempt once; preserve the local-route failure before generation, $0.046007 provisional debit, zero rentals and complete test-data cleanup. Original permission consumed; one separate replacement subsequently approved and completed within the original total bounds.
- [x] Require actual setup → quote → deck preflight before any future rental; production 404 and external URL rejected. Controller regression proves no provider call when preflight fails.
- [x] Pass the corrected twenty-track retained-audio two-listener rehearsal, complete recordings, Stop/credits and privacy/cleanup; this is separate from fresh generation.
- [x] Pass the approved corrected fresh-GPU replacement: twenty unique originals, two complete R2 recordings, recovery, Stop/credits, capacity and privacy/cleanup. Zero rentals; cumulative 21.03 minutes and $0.143507 provisional debit within the original cap. No vocal candidate qualified; all 22 review players pass Chromium/WebKit play/seek/layout. Owner accepts these two sets and transitions (“they are fine”); broader professional/venue quality remains open.
- [x] Archive/audit/export iOS 0.10.2 (24), pass Apple's validation and upload without errors.
- [x] Update App Store draft metadata and content-rights declaration, capture actual UI on three Simulators, and verify six required iPhone/iPad screenshots COMPLETE.
- [x] Verify build 24 VALID with icon and attach it to draft 0.10.2; manual release retained, no review submission/public release.
- [x] Record the subsequent real singing check: zero quiet detections; pitched input in normal/soft/vibrato phases (58.4%/58.4%/69.11%). This confirms input operation, not labelled accuracy or physical latency.
- [ ] Qualify singing accuracy/physical latency, professional music quality, applicable hosted/payment qualification, reviewer access and popular-song permissions/assets.

## All-product completion pass — 2026-10-26

**PARTIAL overall; current local regression PASS.** [Current product ledger](PRODUCT_COMPLETION.md) supersedes older status summaries without erasing their evidence. The owner-unlocked iPhone has signed **0.10.2 (24)** installed and launched. Website remains local.

- [x] Add Singing Academy to the existing homepage/Start/Tour/catalogue, with an actual UI preview; preserve access gates.
- [x] Expose Report a bug in the public preview footer; verify eleven guides, rating persistence and bug-to-admin in both browsers.
- [x] Correct Basic/Pro structured pricing and update product/request-bound regression fixtures.
- [x] Pass 160 site and 100 isolated database tests, HTTP account/privacy/payment guards, types, production build and Chromium/WebKit product/visual checks.
- [x] Pass five physical iPhone tests for server, Community language/favorites/player and Singing playback/tab cleanup; audit, install and launch signed build 24.
- [x] Confirm the historical temporary R2 object is absent after its lifecycle deadline with a read-only HEAD. No exact deletion-time claim.
- [x] Preserve accepted DJ Studio/Live DJ v1 and DJ Academy scope; consolidate every product's remaining gates.
- [ ] Resolve actual-room microphone accuracy and physical latency; retain existing failed diagnostic evidence.
- [ ] Complete AI DJ professional quality and sustained fresh-generation qualification; corrected retained tests do not supersede the fresh-run harness failure.
- [ ] Complete remaining hosted generation/payment and release gates; no new compute, live purchases, push, deployment or App Store upload in this pass.
- [ ] Obtain permissions/assets for popular-song lessons; supplier reply still pending.

## Reliability follow-through — 2026-10-26

**PARTIAL overall.** [Report](RELIABILITY_FOLLOWTHROUGH.md). Current work remains local. Twenty fresh tracks and both R2 recordings completed; the final browser-meter assertion failed, cleanup passed, and the permit is consumed.

- [x] Separate SSH/renderer/deadline failures and retain bounded private startup evidence before automatic cleanup; five fault checks and thirty-one controller checks pass.
- [x] Fix DC-offset promotion of subthreshold periodic noise; the retained forty-recording benchmark has identical frame classifications before/after. This is not a fix for the owner's quiet-room issue.
- [x] Record the owner's Standard/raw microphone result: 57.99% quiet periodic detections; negligible DC and no clipping. Add explicit optional local input playback; Chromium/WebKit stop, play, clear and permission checks pass.
- [x] Add bounded consecutive stem scheduling on the existing transport/clock; exact boundaries, rhythm coverage, order, compatibility, capacity and late-arrival tests pass.
- [x] Complete 210-second live stem playback and progressive offline equivalence; render a fresh-source 192.863-second arrangement with two-block delivery. This repeats/develops one original, not endless fresh composition. Owner replied “good”: listening acceptance PASS for this specific arrangement; other sets and overall professional quality remain separate.
- [x] Execute the capped reliability run: twenty distinct originals, both complete R2 sets, crash recovery, privacy and cleanup evidence retained; $0.104 provisional usage, zero rentals. Final counter assertion FAIL is preserved.
- [x] Fix test source accounting and concurrent deletion handling with focused regressions; do not alter the consumed authorization hashes.
- [x] Pass corrected-meter retained rehearsal: twenty tracks, complete 307.412/420.348-second R2 sets, lost-response recovery, Stop/credits, privacy/cleanup; at most three sources, no duplicate/unstarted endings.
- [x] Pass final isolated production build/bundle audit, TypeScript and Chromium/WebKit production smoke; 160 site, 188 shared-audio and 38 focused Python checks. Stable preview remains on port 3000; current built candidate is on port 3008.
- [ ] Resolve actual microphone noise/missed singing, physical latency and professional musical acceptance; do not close these with synthetic tests.
- [x] Prepare the tested local release candidate and current acceptance ledger.
- [ ] Publish only when the owner authorizes the concrete tested release; production Vercel savings remain unmeasured.
- [ ] Popular-song permissions/assets: owner confirms no Tency reply yet; no purchase or further enquiry.

## Coherent performance and input diagnosis — 2026-10-26

**PARTIAL overall; bounded stem prototype PASS.** [Report](COHERENT_PERFORMANCE.md). Website changes remain local. The separately approved GPU attempt was cleaned up after startup failure; no training or publication.

- [x] Audit reported Vercel CPU costs read-only: $2.996 build CPU versus $0.0422 runtime CPU in the current October period; 96 deployments include 13 documentation-only builds. [Evidence and recommended savings](VERCEL_COST_REVIEW.md). No billing/deployment settings changed.
- [x] Add a previous-deployment build guard and coalesce display polling. Skip verified docs/native-only changes; retain builds for shared sources or unknown history. Hidden-tab polling pauses; concurrent public gallery reads merge; favorites poll every minute. 159 tests, TypeScript/build and Chromium/WebKit request checks pass. [Details](VERCEL_COST_REVIEW.md). No push or deployment.

- [x] Reuse the existing separator's four outputs, shared SessionTransport/mixer clock and waveform helper for a 210-second arrangement from one preferred original. Independent real faders, seven sections and one brief vocal passage; owner gives a positive first response. No new-generation or professional-quality claim.
- [x] Render and test the complete score in Chromium; verify Chromium/WebKit controls, play/seek/stop, headroom and no internal 250 ms quiet stretch. Preserve source/stem/clip hashes and listening evidence.
- [x] Add actual microphone selection and processing comparison; preserve the owner's processed result. Noise suppression did not resolve detection; keep lesson thresholds/processing unchanged. Guard fresh capture windows after input interruption.
- [ ] Resolve actual quiet-room detections and singing misses; physical microphone-to-display latency remains NOT RUN.
- [x] Finish current-code two-listener retained-audio rehearsal: twenty distinct retained tracks, recovered lost response, mood changes, Public Stop and Private exhausted credits; complete 307.392/420.340-second R2 recordings, cross-account/private denial and cleanup pass. Browser heap peaked at 82 MiB with at most three sources. This is not fresh GPU generation.
- [x] Prepare a new capped integrated GPU campaign with a separate permit and source checks. [Plan](DJ_INTEGRATED_QUALIFICATION.md); the owner-approved attempt failed before renderer readiness; no audio, rental deleted, zero rentals independently verified, $0.036 provisional provider charges. Permit consumed; no replacement.
- [ ] Qualify fresh context-conditioned music and independent-part performance across longer unique sessions after musical and compute gates; retained loops do not satisfy nonstop fresh generation.
- [ ] Obtain supplier terms and exact backing/lyrics/score for the first popular-song lesson. No mailbox status inferred and no purchase authorized.

## DJ continuity and microphone follow-through — 2026-10-26

**PARTIAL overall; local implementation and scoped checks PASS.** [Current report](CONTINUITY_FOLLOWTHROUGH.md), [release acceptance](RELEASE_ACCEPTANCE.md). Publication remains held.

- [x] Compare twelve identical originals through old/current actual mixers; remove the 2.4-second internal quiet stretch through prepared instrumental handoffs and reduce the track 6 → 7 level jump from +10.87 to -1.11 dB. Owner confirms the handoffs are better but still below professional DJ performance; musical acceptance remains open.
- [x] Verify 63 isolated planner/session/credit/recording checks, TypeScript and 54 Python archive/worker/controller checks; transfer the complete 462.36-second recording through private R2, verify identical bytes/ranges/denial and delete the test object.
- [x] Re-run pinned DJKado pitch/tempo/waveform benchmarks; retain the existing ACE-Step integration, MIT singing detector and one mixer clock. No new dependency or copyleft module copied.
- [x] Provide a local real-microphone diagnostic and preserve the owner's numerical result. Software response is fast, but normal-voice misses and quiet-phase detections remain PARTIAL; refined signal diagnostics are ready.
- [x] Pass the capped fresh continuity-flow qualification: twelve new sources, exactly two initially buffered, 446.82-second playback, full R2 round-trip, observed $0.23665 and independently confirmed zero rentals. One bounded listener run; musical acceptance and longer/multi-user capacity remain open.
- [x] Preserve refined owner microphone data and DJ feedback. Check the OS default input; add actual browser input/processing details to the local diagnostic without recording audio or device identifiers.
- [ ] Resolve unexplained periodic pitch during the owner's reported quiet phase; normal/soft/vibrato detection remains PARTIAL and physical latency is NOT RUN.
- [ ] Build and qualify one coherent original performance with shared musical context and independently controlled parts, reusing existing compatible tools and the same audio clock. The current stereo overlap engine is not professional-quality acceptance.
- [ ] Receive supplier terms/assets for popular songs and implement the first authorized lesson; no mailbox reply can be inferred from the workspace.
- [x] Consolidate the release acceptance ledger; preserve the owner's local-only publication decision.

## Local singing, long playback and DJ continuity — 2026-10-26

**PASS scoped local implementation and checks: singing feedback, recorded-backing rehearsal, DJ delivery, phone lifecycle and cleanup. DJ musical continuity remains PARTIAL.** [Report](LOCAL_AUDIO_FOLLOWTHROUGH.md). No publication or new paid compute.

- [x] Reproduce quiet-voice misses on the 40-recording evaluation corpus and add guarded quiet-input detection shared by holds, phrases and live display. Controlled noise/octave regressions pass; broader room acceptance remains open.
- [x] Prepare four-minute streamed original backing with bounded phrase scoring and live lyrics/pitch. Full Chromium singing run and final Chromium/WebKit seek/retry/pause/denial checks pass; range serving and end-event cleanup corrected. This is a local rehearsal; the six commercial lessons remain pending supplier rights/assets.
- [x] Stress the actual DJ mixer with twelve retained tracks: 507.12 seconds, exactly two initially buffered, later delivery, no pause/error/early stop. Audio scan attributes a 2.4-second quiet stretch to a source track and flags four energy handoffs; musical continuity remains PARTIAL.
- [x] Pass physical iPhone playback/interruption and app-process metrics; install and launch signed 0.10.1 build 23. Reclaim 678 MiB from audited unused caches, preserving originals, models and signed evidence.

## Popular karaoke catalogue preparation — 2026-10-26

**PASS research/preparation and approved supplier enquiry submission; BLOCKED playable catalogue pending permissions and assets.** [Supplier and integration findings](SINGING_POPULAR_SONGS.md).

- [x] Verify all six requested songs in Tency/KaraFun catalogues; preserve exact serial IDs, instrumental ISRCs, version-specific duration/key/tempo and source links. No audio or lyrics copied.
- [x] Audit shared browser/native singing integration: retain live pitch and lyric UI, add exact-recording playback and bounded phrase grading only after supplied asset formats are known. Identify variable-tempo and duet-part requirements.
- [x] Prepare the [non-binding licensing enquiry](SINGING_LICENSING_ENQUIRY.md), including master/publishing/lyrics scope, delivery formats, audience/territory quote scenarios and no training or user-recording distribution.
- [x] Submit the approved six-song enquiry through Tency’s official form with support@jamloom.com for replies; confirmation captured on 2026-10-26. No purchase or paid terms accepted.
- [ ] Receive provider terms/quote and separately authorized licenses/assets; playable commercial lessons and deployment remain pending.

## Singing Academy completion and fresh DJ qualification — 2026-10-26

**PASS expanded local course and signed iPhone installation; PARTIAL qualification.** [Completion report](SINGING_COMPLETION.md). Eight original songs now progress through four stages, with twelve optional warm-ups, full lyrics, live pitch feedback and targeted section practice. Existing scores and the original two songs are preserved.

- [ ] Prepare the six owner-requested popular karaoke songs, including Lewis Capaldi’s Someone You Loved. [Requested catalogue](SINGING_COMPLETION.md#requested-popular-song-catalogue--2026-10-26); permissions and lesson preparation pending, no playable tracks added.
- [x] Implement eight-song curriculum and all 32 section practices. Partial sections do not unlock full-song completion; weak-section retry and unlimited practice are available.
- [x] Verify 26 core/renderer checks, production build/typecheck and Chromium/WebKit song/section flows, including accessibility and microphone cleanup.
- [x] Add the native Sing tab using the same bundled score, detector and engine; persist bounded local progress and stop microphone/audio on departure or interruption. Sign and install Jamloom 0.10.0 build 22 on the connected iPhone; bundle audit passes.
- [x] Benchmark 18 controlled/instrument pitch cases, six tempo cases and four waveform workloads against pinned DJKado modules. Retain the current DJ engine: real-track beat labels do not yet justify replacement.
- [x] Evaluate all 40 vocadito recordings / 29 singers without fitting: current windows match 84.56% of reference voiced frames within 50 cents, including misses; previous windows 76.71%. Owner confirms phone music/microphone/stopping work; three native tests pass. Hardware latency and learning outcomes remain open.
- [x] Attempt the owner-authorized HTTP two-track qualification: twelve fresh tracks, $3/one GPU/forty minutes, stop on failure, no replacements or public activation. [Exact plan](dj-http-flow.md). The host failed SSH startup before any audio; instance deleted, zero rentals independently verified, observed debit $0.001336. Permit consumed, no replacement.
- [ ] Public release HELD by owner: “Keep local for now”. No push/deployment/App Store submission. Fresh DJ qualification remains incomplete after host startup failure; broader physical latency/learning evidence remains open.

## Singing Academy course, stable preview and cleanup — 2026-10-26

**PASS local implementation and controlled audio; PARTIAL human/release qualification.** [Course report](SINGING_ACADEMY.md). Song practice is now the main path: two original pop/dance arrangements with lyrics and live pitch animation. All twelve note drills are grouped under optional Warm-ups. Reuses the audited MIT detector and existing piano/WASM clock; keeps billing and cloud infrastructure unchanged.

- [x] Add two original songs, optional four-stage warm-ups, full-band scores, measured phrase grading, live pitch trace, full lyrics with word highlighting alongside the retained current/upcoming words, local progress migration, per-note advice and unlimited practice.
- [x] Add course navigation, shared product guide, bounded input/progress checks and sample-accurate instrument scheduling; preserve manual notes and take replay.
- [x] Verify 25 core/renderer tests, 13 isolated Academy tests, 12 site tests, build/typecheck/bundle checks and Chromium/WebKit synthetic-microphone course flows; fix cold WebKit piano timing using the actual audio clock.
- [x] Reproduce development reload loop; switch localhost:3000 to built preview. Owner confirms the website is stable after refresh. Root framework trigger remains unproven.
- [x] Reclaim 3.39 GiB of audited inactive caches; preserve recordings, model weights and releases. [Cleanup receipt](evidence/singing-course-20261026/cleanup.json).
- [x] Obtain owner song-flow acceptance: “Music and live feedback work well”. Preserve the exact response in the course evidence.
- [ ] Qualify measured accuracy across singers/microphones, physical latency and learning outcomes; functional owner acceptance does not establish these.
- [ ] Public deployment/native course release remain NOT RUN; no new GPU work or monetization authorized in this increment.

## Open-source audit and first singing lesson — 2026-10-26

**PASS scoped implementation and local benchmarks; PARTIAL qualification.** [Audit](OPEN_SOURCE_AUDIT.md), [license inventory](OPEN_SOURCE_LICENSES.md), [integration plan](INTEGRATION_PLAN.md). Pinned 21 repositories and six model cards; inspected 148 source records. Reused one dependency-free MIT YIN module, existing piano/WASM and Academy route patterns. No duplicate DJ engine, billing changes, paid compute or publication.

- [x] Compare existing engine and upstream components; measure real CC0 piano pitch, generated-track tempo/waveform preparation and offline stretch. Preserve exact inputs and limitations.
- [x] Build one original singing lesson: real piano, explicit mic, measured pitch, two-second hold, cleanup, guide and unlimited practice; include exact MIT notice in browser/offline bundles.
- [x] Verify four singing unit tests, thirteen isolated Academy tests, eleven navigation/config tests, production build/typecheck/bundle audits and Chromium/WebKit controlled audio checks.
- [x] Preserve existing ACE-Step integration and paid-run evidence; document code/weight/sample grants separately, blocked copyleft/unlicensed reuse and remaining benchmark scope.
- [ ] Qualify real singers and physical microphone latency/room noise. Controlled browser PCM is not real singing evidence.
- [ ] Run fresh house/tech-house/techno model comparison and corrected two-track hosted qualification after a new capped compute authorization; previous permits are consumed.
- [ ] Obtain deployment approval and physical acceptance for Singing Academy; no native mobile lesson is released.

## Incremental archives and two-track startup — 2026-10-26

**PASS local repair and retained-audio replay; FAIL fresh qualification; PASS cleanup.** The owner approved the $3 twelve-track run, which stopped on its first raw SCP transfer. One playable original is preserved; no fresh two-track startup occurred. The permit is consumed and no replacement was started. The follow-up local correction uses the authenticated renderer connection for raw audio. [Report and evidence](dj-flow-buffer.md).

- [x] Verify atomic/raw hash publication, interrupted transfer retention, overwrite and budget guards, exact startup identity and failure detection. After the HTTP correction, all 67 Python checks pass.
- [x] Inject a missing next track into the real browser mixer; it rejects the incomplete performance promptly.
- [x] Complete the twelve-track retained-audio rehearsal: 507.12 seconds, exactly two initial tracks, later delivery delayed 28 seconds on a thirty-second cadence, no early stop/error/pause. Fresh generation remains a separate check.
- [x] Execute the single approved attempt; stop on SCP exit 255 and delete instance 57793043 after 421.72 seconds. Separate account verification confirms zero rentals and approximately $0.064502 observed debit.
- [x] Remove the separate raw SCP connection. Verify current-output authentication/hash/expiry limits and a real local 23.04 MB HTTP transfer. Preserve the failed attempt's original hashes and results.
- [ ] Qualify twelve fresh outputs through the corrected HTTP archive and accepted mixer. Local checks cannot establish hosted throughput; a new capped authorization is required. No replacement or public activation is authorized.

## Selective overlapping grooves and mobile rating completion — 2026-10-26

**PASS implementation and technical checks; PARTIAL musical qualification.** The owner accepts moving on from phone ratings after reaching sign-in; authenticated physical saving is not claimed. Build 21 is installed and the unwanted training section is removed. The owner confirms the long-intro entry correction is improving the handoff and requests selective extended overlaps.

- [x] Add measured sixteen-/thirty-two-beat instrumental blends with full region coverage and thirty seconds of incoming preparation reserve; keep conservative vocal/manual/uncertain transitions.
- [x] Keep the outgoing bass until the incoming bass takes over, avoiding the old simultaneous bass attenuation.
- [x] Verify 154 website tests, eighteen planner/analysis checks, thirteen model-study tests, build/bundle audits, and actual before/after mixer recordings with a 7.5-second overlap and measured bass automation.
- [x] Push and deploy code `ba305d0058f842ca6c31dc88096b34dbd68c8dd0` through Vercel; public routes and authenticated endpoint boundaries pass. Public AI DJ activation remains held.
- [x] Obtain owner acceptance of the exact extended-blend comparison: “yes it is much better”. Preserve both sources and captures.
- [ ] Qualify broader full-set arrangement continuity; the accepted pair does not establish universal professional quality.
- [ ] Qualify the intended two-track startup buffer with the shorter usable sections. Archive repair passes locally; the new paid attempt failed on its first SCP transfer, followed by a local HTTP correction. Both permits are consumed; zero rentals remain. See the current evidence above.

## Rating save correction and generation flow — 2026-10-26

**PARTIAL; physical rating save and musical acceptance remain open.** The owner reports that build 20 makes rating choices tappable but Save stays faded, and requests removal of the phone's “Help improve Jamloom” section. The shared rating screen now routes Save to sign-in when required, preserves the selection through sign-in, and allows retrying a failed initial load. Removing the training section does not grant consent or start training. Existing separately granted permission is retained when changing a rating.

- [x] Deploy website revision `f5f251cc` through GitHub/Vercel; verify production routes, public guides, bug-report entry, authentication boundaries and privacy disclosure.
- [x] Publish Apple privacy answers; no App Store submission or public AI DJ activation.
- [x] Preserve owner rejection of the representative set at 0:53 and 2:26. Capture revised handoffs using the same originals: shorter uncertain instrumental overlap and measured-beat vocal fades without bass exchange.
- [x] Verify 153 website tests, 17 planner/analysis checks, build/bundle audit and four focused comparison players in Chromium/WebKit desktop/mobile.
- [x] Install 0.9.6 build21; verify sign-in/save/reopen in Simulator. Owner reaches sign-in and requests moving on without signing in. Physical authenticated save remains NOT RUN.
- [ ] Owner rejects both revised handoffs: mismatched energy and separate-song feeling. Long-intro validator corrected and four-track capture/player checks pass; owner review pending. Wider arrangement matching and sustained capacity with shorter usable sections remain open.
- [x] Execute the twelve-track permit and delete the GPU: all playable outputs verified, warm calls 21.49–24.11 seconds, 568.08-second playback, observed $0.095944. Overall FAIL because final raw archive timed out; only ten raw outputs retained. Six-track initial buffer means two-track startup remains unverified. No replacement authorized.

## Release follow-through and sustained transition energy — 2026-10-26

**PASS local checks and Apple privacy publication; PARTIAL full release.** The owner authorized the website deployment, App Store privacy update and physical 0.9.5 verification. The new mix-edge detector requires two seconds of sustained body-level energy instead of accepting an isolated loud hit in a weak intro. Cached analysis is upgraded while preserving human mix-point reviews; internal rests and original files are retained. This remains an estimate, not verified musical phrasing.

- [x] Verify 152 website tests, 71 isolated database tests, 16 planner/analysis checks, production build/bundle audit, Chromium/WebKit product-help/feedback and deck controls.
- [x] Build and audit signed iPhone 0.9.5/build 18.
- [x] Publish matching Apple privacy answers for optional training and rating analysis; retain existing purposes and no tracking.
- [x] Capture a representative 180.48-second set with instrumental spacing and one accepted vocal original; real mixer actions and quiet-scan checks pass.
- [ ] Obtain owner listening acceptance for the representative set.
- [x] Push/deploy `f5f251cc` and verify live routes; see current evidence above.
- [ ] Physical guide works; rating save failed through 0.9.6 build20 and remains open above.
- [ ] Fresh generation-flow attempt ended with an archive-transfer failure and confirmed cleanup; the local follow-up fix is recorded above. Public AI DJ activation stays held.

## Rejected DJ set: transition and vocal repetition — 2026-10-26

**FAIL original full-set listening; PARTIAL corrected boundary, owner confirms improvement.** The owner reports awkward transitions, especially around 3:10, and too much “Feel alive”. The exact recording switches clip 4 → 5 at 189.904 seconds; no extra vocal loop was applied. All six controlled benchmark inputs reused the same lyrics. Previous clip rankings still stand.

- [x] Preserve hash-bound rejection and the exact timestamp; reproduce the historical handoff within 24 ms.
- [x] Protect unreviewed vocal edges from one-bar bass exchanges; rotate future sparse hook requests across the session.
- [x] Verify 15 planner/analysis and 52 Python checks plus TypeScript; preserve consumed compute approvals. Capture a real-mixer before/after boundary comparison using the same two originals, without paid compute.
- [x] Bind owner feedback to both exact comparison clips: “yes it is better but still needs some work”. Keep the vocal-edge guard; this is partial improvement, not final acceptance.
- [ ] Refine musical handoffs and sparse distinct vocals, then qualify full performances and close release gates. No new paid compute or publication.

[Diagnosis and evidence](dj-transition-feedback.md).

## Product help, ratings and training intake — 2026-10-26

**PASS implementation and local verification; PARTIAL release.** Product question-mark guides, shared web/iPhone ratings, explicit owner training permission, hash-bound rights review and public bug reports into the admin inbox are complete locally. Public visibility does not grant training rights; local ratings do not upload audio. No training starts automatically.

- [x] Implement feedback storage, ownership/visibility checks, audited rights review and a fresh expiring training manifest.
- [x] Verify 56 website/database regression checks, including eight new feedback checks; website build, TypeScript and bundle audit pass.
- [x] Apply reviewed migration 0030 to the verified production database after a full private backup; repeat is a no-op.
- [x] Verify ten help routes in Chromium/WebKit at desktop/mobile sizes; modal blur/focus/Close/Escape, ratings, permission/withdrawal, and bug submission through the admin inbox pass.
- [x] Verify native account tests, actual Simulator account/feedback HTTP flow, Community help/rating sheet, landscape DJ guide and unsigned 0.9.5/build 18 Release bundle.
- [x] Prepare matching website/native privacy disclosures and release addendum.
- [ ] Deploy the matching website, update App Store privacy answers and install/verify the new physical iPhone candidate before release. No push, deployment or upload in this increment.
- [ ] Train/evaluate from eligible reviewed music when enough suitable consented data is available; this increment implements intake, not new learned weights.

[Implementation and evidence](product-feedback.md).

## Preferred DJ music consistency — 2026-10-26

**PASS six-output GPU execution and cleanup; PARTIAL quality qualification.** The owner approved one $3/one-GPU/forty-minute attempt with no replacement. All six fresh sixty-second outputs completed in 850.33 rental seconds. Observed provider cost is $0.111, not a final invoice; independent inventory confirms zero rentals. Blinded individual playback/seek checks pass in Chromium/WebKit desktop/mobile. Owner rankings favor clips 1, 4 and 5 within their pairs, but 5–6 are weakest overall; the turbo recipe wins all three comparisons, not universal acceptance. No new training or public activation.

- [x] Retain exact preferred recipes across three fresh matched seeds, raw outputs, execution hashes and strict permit checks; 61 Python checks pass.
- [x] Execute the single authorized attempt, reconcile observed charges and consume its permit.
- [x] Prepare the six-clip listening comparison and verify all players with speakers muted.
- [x] Record exact-file owner rankings and screen all six vocal stems under local memory/time limits; no complete short phrase qualifies.
- [x] Capture all six through the actual mixer: 284.76 seconds, measured crossfader/level changes and deliberate holds on unqualified vocal effects. Complete a conservative capacity screen; two-listener throughput is not established.
- [ ] Improve the weak third-seed results, obtain full-set acceptance, qualify short sung hooks and sustained hosting/venue/release gates.

[Study and evidence](dj-preferred-consistency.md).

## AI DJ model-quality completion work — 2026-10-26

**PARTIAL; PASS bounded GPU run, cleanup and owner acceptance of samples 5–6.** Prepared a different model/sampling comparison after rejected voice conversion and the Mac memory hold. Six matched planned outputs compare turbo/base house, bass and sparse singing in musical context. No new third-party audio or training. The owner approved the $3 / one-GPU / forty-minute / six-call plan; its single attempt produced all six outputs in 739.997 seconds and is consumed. Zero rentals remain; observed provider cost is $0.11. No replacement or public activation.

- [x] Pin base-model code/weight hashes and publisher terms; import its code locally without model weights.
- [x] Implement ordered model switching, raw-candidate retention and a research-only 120-second bound; live generation remains limited to thirty seconds.
- [x] Verify strict fresh approval, package boundaries, model/manifest changes, defaults and cleanup; 76 final local tests pass.
- [x] Reject research-model receipts at the serving boundary; 150 website tests, 38 isolated database checks and TypeScript pass.
- [x] Obtain the new capped authorization; start the single bounded attempt with independent cleanup.
- [x] Complete the six-output comparison, retain raw audio and execution hashes, reconcile observed rental cost and verify zero rentals.
- [x] Verify all six blinded players in Chromium/WebKit desktop/mobile; complete bounded local phrase analysis. No safe short hook qualified.
- [x] Capture all six new originals through the actual mixer: 289.32 seconds, real filter/roll/echo actions and no detected 250 ms silence. Measure final-generator capacity constraints.
- [x] Record hash-verified owner feedback: 1 over 2, 4 over 3; both 5 and 6 good, with 6 more energetic and closer to real DJ performance and 5 calmer. Preserve task-specific recipe preferences.
- [ ] Establish fresh-seed consistency and full-set listening acceptance; separate short vocal, sustained hosting/costs and venue/release gates remain open.
- [ ] Qualify short vocal selection, whole performances, sustained hosting/costs, venue use and release.

[Completed technical comparison](dj-model-comparison.md).

## DJ voice completion follow-through — 2026-10-26

**FAIL owner vocal improvement; PARTIAL implementation.** Tested the actual Music DNA voice-conversion stage on the retained DJ candidate using existing local models. Execution completed in 40.37 seconds; the owner reports “No meaningful improvement.” No complete four-beat phrase passed selection. A fresh thirty-second house vocal through the existing singer pipeline then stopped during model loading at the memory floor, before audio; no retry, download, rental or activation.

- [x] Support ten-second voices and sixty-second originals in the shared separator while retaining byte/format/model checks; ten separation/identity checks pass.
- [x] Execute offline conversion, independently verify mix PCM and produce a matched-level comparison; Chromium/WebKit desktop/mobile playback and seeking pass.
- [x] Bind the owner rejection to both served files and mark the comparison rejected; keep it out of the product.
- [x] Prepare the musical-context diagnostic, enforce memory/time bounds and retain the resource-stop evidence without claiming an audio result.
- [ ] Qualify natural short singing and consistent original music. Neither conversion nor the held render closes this gate.
- [ ] Qualify fresh complete sets, sustained hosted capacity/costs, physical venue use and release. No push or deployment.

[Evidence and remaining limits](dj-voice-context.md).

## Separate singing completion work — 2026-10-26

**PARTIAL implementation; FAIL natural singing.** The owner requested all remaining work. The approved $3 / one-GPU / 20-minute / four-call comparison stopped after the first ten-second candidate hit the level guard. One raw candidate was retained; no mixed hook was delivered and the remaining three calls were not run. GPU deletion is independently confirmed after 337.58 seconds. The account debit snapshot was $0.048793; later provider-specific charges are $0.072, not a settled invoice. The owner heard singing but rated it “unnatural or unclear”; no promotion.

- [x] Implement shared quiet-bounded phrase selection and sparse mixing; retain the two-second limit and unchanged surrounding audio.
- [x] Complete the authorized single attempt, retain the failed candidate, verify cleanup and record the hash-bound owner rejection. No replacement is authorized.
- [x] Correct the separate voice's inherited export setting to normalize before float WAV export; keep repaint behavior and rejection guards. Local parameter checks pass; GPU execution of this correction is NOT RUN.
- [x] Retain private worker error details without exposing them in HTTP responses; test execution-hash collection during failed startup and cleanup.
- [x] Report zero available listener slots while service capacity is held. 81 final Python checks, 150 site tests, 38 isolated database/session/process checks and TypeScript pass.
- [x] Verify the single rejected raw diagnostic in Chromium/WebKit at desktop/mobile sizes: play, seek, no autoplay or page errors. This is not the uncompleted four-candidate comparison.
- [ ] Qualify natural short singing, fresh musical consistency and full-set performance; the owner rejects this voice.
- [ ] Qualify sustained hosted capacity/costs and physical venue/release gates. No image build, deployment or activation occurred.

[Implementation, failure evidence and remaining limits](dj-isolated-singing.md).

## AI DJ completion continuation — 2026-10-26

**PARTIAL; no public activation.** The owner requested all remaining work after the failed singing study. The next vocal comparison isolates source-latent injection using the pinned upstream implementation. Its first approved attempt lost the provider SSH connection before audio and was deleted (62.47 seconds, about $0.003325 observed debit, independently zero rentals). The separately approved replacement rendered one raw candidate that fails clipping/continuity validation, then stopped. Both attempts total 424.03 seconds and $0.039556 observed combined debit, with independently zero rentals. The other three edits were not rendered; no new vocal passed. [Vocal-mode report](dj-vocal-mode.md).

- [x] Bind the four-edit experiment to unchanged source hashes, seeds and lyrics; verify the upstream mode calculation and strict permits. 69 Python checks pass.
- [x] Recover one transient session API failure with identical Start/Next payloads; retain cancellation, credit and authorization failures. Six focused client tests, 150 website tests, 36 isolated session/accounting/process tests, typecheck, optimized build and bundle audit pass.
- [x] Complete the actual browser lost-response check: Start/Next/Played recover, four unique procedural tracks, 121.748-second complete private R2 recording, settled credits and cleanup. Preliminary fixture/selector failures retained. [Recovery report](dj-session-recovery.md).
- [x] Complete the approved replacement and verify cleanup; retain its failed candidate and reproduce rejection locally. A known-vocal positive control also defeats tiny-Whisper screening, so empty transcripts are not used as voice evidence.
- [ ] Produce and qualify actual natural short singing; the current repaint attempt failed audio validation and has no listening approval.
- [ ] Qualify fresh musical consistency, whole sets, sustained hosted capacity, full costs and venue/release gates. Historical bounded tests do not establish these.

## AI DJ completion follow-through — 2026-10-26

**PARTIAL; paired listening favors planning, release-quality gate remains open.** The owner requested all remaining work. The next comparison tests the existing model's semantic music planner, which was disabled in prior DJ renders; it does not reuse synthetic cover guides or train on reference audio. Six tracks and at most two short vocal candidates are explicitly approved under a new $3 / one-GPU / 20-minute cap, stop on failure and no public activation. The run completed in 522 seconds with about $0.075 observed debit and zero remaining rentals; its authorization is consumed. All six originals pass technical checks; both fresh voice candidates were too long and correctly rejected. Owner prefers planned clips in both matched pairs and fresh house over fresh bass; this establishes preference, not party-ready consistency.

- [x] Add opt-in semantic planning with initialized-model and actual-code receipts; preserve the baseline and reject silent fallback.
- [x] Add vocal skip reasons and whether a candidate was generated, without weakening timing or duration checks.
- [x] Prepare and validate the exact paired comparison; 58 local checks pass.
- [x] Prepare the manually triggered cached-image build, nonpublishing by default, with offline package checks; build/GPU startup remain NOT RUN.
- [x] Complete the approved eight-render run, verify source/audio hashes and cleanup, and check six-clip playback/seek in Chromium and WebKit.
- [x] Record hash-verified blinded preferences: planned house and bass win their matched pairs; fresh house preferred to fresh bass.
- [x] Generate and audition four local short spoken hooks; record rejection of 1–3 and only-okay hook 4. Follow the owner’s correction toward Music DNA-style singing; do not promote TTS.
- [x] Prepare and test Music DNA-style sung edits with original accompaniment, strict short windows, retained raw candidates and a separate capped permit; the approved first run failed before audio on a missing package manifest, was deleted (~$0.033), and the isolated-package repair passes. The separately approved replacement completed four edits; both attempts total 699.26 seconds and $0.112580 observed debit, with zero rentals. Audio integrity and all 12 browser players pass. Owner rejected all four for no audible singing and reported a dropout in clip 1. A new continuity guard rejects that retained candidate; 67 checks pass. The page marks the batch rejected, with no production promotion. [Plan](dj-sung-hooks.md).
- [ ] Establish party-ready consistency and qualify actual short vocals without relaxing the two-second duration or supported-beat checks.
- [ ] Build and qualify a cached image on approved infrastructure; the local Docker engine is stopped and the Mac has about 20 GB free.
- [ ] Qualify sustained hosting, full operating costs, whole-set musical performance and venue playback before deployment/activation.

[Planner comparison and current evidence](dj-planner-comparison.md).

## AI DJ finish campaign — 2026-10-25

**PARTIAL implementation; FAIL musical recovery (owner feedback 2026-10-26).** The owner requested all remaining targets together. A controlled recovery study separates guide composition from model randomness, preserving the previously accepted vocal treatments. The approved replacement completed six tracks and cleanup; both attempts total 647.70 seconds and about $0.05960 observed debit, within the $3 / one-GPU / 20-minute combined bounds. The owner rejected clips 1 and 3–6; clip 2 is only “just okay” and is byte-identical to the earlier preferred baseline. No party-ready result or quality improvement was accepted; neither vocal opportunity passed timing. No public activation or live purchases.

- [x] Diagnose the rejected study against the exact preferred request and distinguish measured differences from an unproven cause.
- [x] Prepare and test independent guide/model seed controls and two original vocal opportunities; obtain fresh capped approval.
- [x] Align explicit DJ test/live mode across session API, dispatcher, watchdog and readiness; bind live permits to that mode.
- [x] Add a separately gated hosted cleanup route, overlap lock and registered-rental reconciliation during launch/maintenance holds.
- [x] Complete the approved replacement, verify worker/guide/audio hashes, cost bounds and zero remaining rentals; publish six blinded clips with Chromium/WebKit play/seek checks.
- [x] Prepare a pinned DJ-only cached-image recipe and pass its static scope check; actual image build and cold startup remain NOT RUN.
- [x] Record hash-verified owner ratings and unblind the conditions: five rejected alternatives and one only-okay baseline replay; no promotion.
- [ ] Revise the generation approach and establish accepted quality on new compositions; seed changes and fixed-guide reuse failed this study.
- [ ] Qualify actual fresh short vocals; two opportunities stayed instrumental.
- [x] Capture all six tracks through the real mixer: 5:26, three automatic gestures, clean stop and no detected quiet gaps of 250 ms or more.
- [ ] Qualify fresh complete-set musical performance and physical venue playback.
- [ ] Qualify approved continuous hosting, full costs and deployment before activation.

[Campaign and release gates](ai-dj-finish-campaign.md).

## Guided bass and short vocal performance — 2026-10-25

**FAIL fresh musical quality; PASS owner acceptance of existing vocal effects and local vocal/performance implementation.** The preferred guided-bass approach now supports separate original sung/chanted hook candidates. Short phrases can receive a repeat, echo or both with matching deck events. Real Chromium/WebKit PCM checks pass, including unchanged audio before the effect and bounded output. All nine reference files match prior full-file research; exact reference vocal/action annotations remain unverified. Six fresh guided instrumentals completed, with $0.058 observed debit and zero remaining rentals. The GPU run skipped all three vocal placements; fresh vocal qualification remains FAIL. The subsequent timing repair passes local worker/browser checks and produces a 4:55 instrumental mix with four real automatic gestures and no detected quiet gaps of 250 ms or more; the owner subsequently rejected all six originals as worse and accepted the existing vocal treatments. Fresh voice quality and full-set transition acceptance remain open.

- [x] Route guided instrumentals and separate original vocal candidates; keep guided generation opt-in.
- [x] Add backward-compatible vocal echo receipts and bounded real deck treatments; verify playback and cancellation.
- [x] Publish four actual vocal-effect treatments using an existing accepted original.
- [x] Prepare and obtain approval for the exact six-track / three-vocal-candidate / $3 / one-GPU / 20-minute study.
- [x] Complete fresh generation, confirm cleanup, and record a full set with the real mixer.
- [x] Diagnose skipped vocals; verify relocated percussion-supported cues in the worker and browser without relaxing timing/error bounds.
- [x] Capture the repaired full set and verify playback/seek in Chromium and WebKit; retain the earlier capture separately.
- [ ] Qualify actual newly generated vocals with the repaired placement; the local model attempt was held for memory.
- [x] Record hash-verified owner verdicts: all six originals rejected; existing repeat/echo/combined treatments accepted.
- [x] Diagnose the failed consistency study against the exact earlier preferred clip 2; isolate guide/model seeds in the recovery campaign without promoting the rejected batch.
- [ ] Establish fresh musical quality, vocal placement, direction changes and full-set transition acceptance.
- [ ] Qualify sustained production capacity, complete operating costs and physical venue use before activation.

[Report and limits](dj-guided-set.md). [Vocal effects](http://localhost:8766/vocal-effects/review/). [Six originals](http://localhost:8766/guided-originals/review/). [Revised set](http://localhost:8766/guided-performance/review/).

## Original composition-guided generation — 2026-10-25

**PASS local implementation, approved GPU comparison and cleanup; PARTIAL musical improvement.** Added an experimental original-score path with distinct kick, drums, bass, chords and hook, recurring motifs, phrase development and stable handoff sections. The approved four-track comparison completed in 480 seconds with about $0.036 observed debit and zero remaining rentals. All four fresh originals are complete, distinct and unclipped; per-track generation took 1.97–3.72 seconds. 49 Python tests and Chromium/WebKit playback checks pass. Remote score hashes match; remote/local guide PCM hashes differ. Owner selected clip 2, the composition-guided bass sample, as the preferred clip. Other clips have no explicit individual verdict; reference parity, consistency and guide adherence remain unestablished. Serving defaults are unchanged.

- [x] Compose and render actual original house/bass guides with controlled layers and inspectable scores.
- [x] Add opt-in source conditioning, guide receipts, worker provenance and a bounded four-output comparison.
- [x] Verify audio integrity, local deterministic rendering, budgets, adapter transport and browser audition controls.
- [x] Complete the approved $3/one-GPU/20-minute comparison, confirm cleanup and verify the four blinded listening copies.
- [x] Record the owner’s blinded preference for clip 2 and verify its source/listening hashes against the condition key.
- [ ] Review whole-package musical quality and guide adherence before any promotion; no reference parity claimed.

[Report and evidence](dj-composition-guides.md). [Composition sketches](http://localhost:8766/composition-guides/review/). [Four fresh originals](http://localhost:8766/composition-originals/review/).

## Whole-performance reference research — 2026-10-25

**PARTIAL musical research; PASS full-file measurements and sampled execution; FAIL semantic-label suitability.** The owner requires the complete experience to match the reference performances, not just rhythm. Reanalyzed all nine references (10 h 14 min) and six rated originals in stereo; compared 102 timestamped passages using the existing local audio/text model. Measured low-bass/stereo differences are recorded. Known synthetic controls exposed false voice/section rankings, so those labels are not admitted as musical truth. Reviewed primary artist/model sources and separated composition, timbre, groove, arrangement, voice, production, performance and set-development requirements. No paid compute, uploads, downloads, training or product changes.

- [x] Complete bounded stereo analysis and retain hash-bound comparisons and a visual report.
- [x] Sample all reference files and rated originals; sanity-check the semantic auditor and preserve its failure.
- [x] Produce timestamped research locations, a whole-performance acceptance framework and a primary-source tool review.
- [ ] Validate reliable composition, vocal, phrase and performance annotations; current top-ranked text labels are insufficient.
- [ ] Demonstrate reference-comparable original music and continuous performances across unseen seeds; no quality parity established.

[Research report and evidence](dj-sound-research.md).

## House consistency study and accepted-track set — 2026-10-25

**PARTIAL overall; PASS local study implementation, analysis and replay.** Compared the accepted house samples with the rejected seed and prepared a paired, blinded test of a clearer midrange hook. The owner approved six instrumental tracks across three seeds, $3 maximum, one GPU and 20 minutes with automatic cleanup. All six fresh tracks passed technical checks; the GPU is deleted, zero rentals remain, and observed charges are about $0.024 after 298 seconds. Human acceptance is pending. The accepted-track set plays in both browsers and performs a brief vocal repeat; two short quiet intervals inherited from its third track keep musical continuity PARTIAL.

- [x] Analyze accepted/rejected house samples and predeclare one focused hypothesis.
- [x] Add the bounded, hash-pinned six-track paired study without changing serving defaults.
- [x] Render the accepted-track set with real DJ actions and the existing guarded vocal repeat.
- [x] Verify authorization tests, capture, playback, seeking and mobile layout.
- [x] Finish the authorized generation, independently confirm cleanup and serve the blinded clips.
- [ ] Record human ratings before unblinding; qualify house consistency and the set's musical continuity.

[Report and evidence](dj-house-consistency.md).

## DJ quality iteration and completed phone check — 2026-10-25

**PARTIAL overall; PASS local implementation and checks.** Added a separately selectable arrangement candidate, sustained-energy beat handoffs and sparse vocals placed where the midrange is less busy. Existing generation remains the default. The owner confirmed the installed phone language filter and bottom player work. The approved comparison produced four fresh originals in 282 seconds, with about $0.028 observed debit. The GPU is deleted; vocals were skipped by timing guards. Musical acceptance is PARTIAL: house 1/2 are good without a winner; bass 3/4 and fresh variations 5/6 are rejected. No promotion or public activation.

- [x] Preserve style, mood, energy and beat direction in a coherent arrangement candidate.
- [x] Keep beat handoffs inside strong audio and continuous measured regions.
- [x] Place brief vocal hooks on supported beats with less midrange competition.
- [x] Complete owner verification of the iPhone player and language filter.
- [x] Capture both real mixers: complete, unclipped audio without measured long silence. The same handoff timings on this material do not establish an audible improvement.
- [x] Run the approved fresh comparison, verify four distinct tracks and confirm zero remaining rentals.
- [x] Record owner listening: house 1/2 accepted, bass 3/4 rejected (4 slightly better), second-seed 5/6 rejected.
- [ ] Improve house consistency across seeds and obtain broader musical acceptance; Bass Playground and vocal timing remain unqualified.

[Report and evidence](dj-quality.md).

## iPhone bottom music player — 2026-10-25

**PASS implementation, simulator validation, signed Release build, iPhone install and launch.** Jamloom 0.9.4 (17) adds pause/resume, 15-second rewind/forward and a seek slider for songs and streamed DJ recordings. Community playback survives language/collection/Favorites browsing. Final targeted run: 23 passed, 2 live-service tests skipped, 0 failed. Owner confirmed the language filter and bottom controls work on the physical iPhone ("Everything works"). App Store release remains NOT RUN; background playback retains the existing stop behavior.

- [x] Reuse the native and streaming players with visible bottom controls.
- [x] Verify seek boundaries, pause/resume, streaming cleanup and Community filter continuity.
- [x] Audit, sign, install and launch the update on iPhone.

[Report and evidence](ios-bottom-player.md).

## iPhone Community language filter — 2026-10-25

**PASS implementation, simulator validation, signed build, iPhone install and launch.** Jamloom 0.9.3 (16) adds a dedicated Language menu, server-side language filtering before pagination, Favorites filtering, legacy-name normalization and Clear filters. Final targeted run: 18 passed, 2 environment-gated live tests skipped, 0 failed. Owner confirmed the language filter works on the physical iPhone with 0.9.4; App Store release remains NOT RUN.

- [x] Filter the full public catalogue and preserve language on pagination/refresh.
- [x] Combine language with existing filters and support legacy examples/Favorites.
- [x] Verify the UI and transport, audit the Release bundle, install and launch on iPhone.

[Report and evidence](ios-community-language.md).

## Audible before/after comparison — 2026-10-25

**PASS technical generation, mixing replay and playback.** Created a fresh 60-second house/Bass Playground pair on the same seed/model plus an old/current mixer comparison using identical retained originals. The approved replacement succeeded; both rentals are deleted. Total rental time was 732 seconds with about $0.062 observed debit within the original $3 cap. All four listening clips play and seek in Chromium/WebKit. Human listening is PARTIAL: the owner hears improvement but says the samples remain below the supplied references. These test presets, not fine-tuned music weights.

- [x] Produce and serve an actual old/current mixer comparison without new compute.
- [x] Record the exact fresh-generation pair and enforce budget/request/cleanup bounds.
- [x] Complete the approved replacement, verify both fresh tracks and confirm cleanup.
- [x] Record human feedback: improving, but below reference quality.
- [ ] Improve and qualify musical arrangement, groove/timbre consistency and phrase continuity; live generation remains disabled.

[Report and evidence](dj-audible-comparison.md). [Listen to all four clips](http://localhost:8766/audible-comparison/review/).

## DJ reference analysis, experimental learning and style choices — 2026-10-25

**PASS local analysis/experiment/implementation; PARTIAL learned DJ capability.** Fully analyzed nine recordings (10 h 14 min), excluding Blood Club, without copying audio. Fitted and calibrated a private numeric energy-direction model; macro F1 improves over hold/momentum, but its 11.4% false-change rate misses the restraint target. Weights remain outside the live player. Added neutral visual style choices and connected their generation/performance settings.

- [x] Inventory and hash every source; analyze full recordings by folder with bounded memory.
- [x] Fit a numeric structure model and compare against deterministic baselines with recorded split limitations.
- [x] Add Bass Playground, Club Flow, Peak Time, Hip-hop and Chill & Groove; preserve legacy sounds and omit performer names.
- [x] Verify original prompt transport, style validation, safety guards, browser controls and resource boundaries.
- [ ] Complete independent expert-action/listening qualification and commercial model-rights review before promoting learned weights. Fresh GPU generation for the new styles remains NOT RUN; no new compute or deployment.

[Report and evidence](dj-reference-styles.md). [Local reference study](http://localhost:8766/reference-styles/review/).

## AI DJ live performance and beat direction — 2026-10-25

**PASS local implementation and technical replay; PARTIAL musical qualification.** Real filter/roll/echo moves and deck feedback, energy-aware equal-power handoffs, and Keep/change beat commands are implemented. Fixed an early voice fade found by captured-audio checks. Four final three-track recordings pass Chromium/WebKit with no silence at -60 dB lasting 250 ms. No new GPU rental, training, publication or public activation.

- [x] Improve transition continuity and verify actual captured audio.
- [x] Add restrained beat-timed performance moves, manual takeover and synchronized controls.
- [x] Wire Keep/change beat through typed commands, UI, immutable session settings and renderer requests.
- [x] Verify tests, production build, browser controls, recording and local listening-page playback.
- [ ] Obtain human acceptance of the new performances and a freshly authorized GPU check of beat-direction adherence. Future supplied DJ samples still need verified analysis/training rights; no learned DJ training claimed.

[Report and checks](ai-dj-live-performance.md). [Local listening](http://localhost:8766/live-performance/review/).

## Local AI DJ listening-page playback — 2026-10-25

**PASS local fix.** Public/private full sets now use finalized MP3 listening copies with duration metadata, seeking and download links. The loopback review server supports byte ranges (206) and rejects invalid ranges/private symlink targets. Original captures remain unchanged. No generation, cloud writes or website deployment.

Chromium and WebKit: both sets play muted, seek beyond 3:40, pause, show finite durations and stop the other player; desktop/mobile layout and console checks PASS. Server range/boundary regression PASS. Native Safari on the owner's device remains NOT RUN. Earlier browser checks only proved playback started and missed the infinite-duration Chromium result and server range limitation.

Review: <http://localhost:8766/hosted-sessions/review/>. Restart server: `python3 scripts/review_serve.py`. Evidence: `/tmp/jamloom-review-playback.json`, `/tmp/jamloom-review-fixed-chromium.png`, `/tmp/jamloom-review-fixed-webkit.png`, `/tmp/jamloom-review-server-tests.log`.

## AI DJ hosted-operation qualification — 2026-10-25

**PASS bounded session operation, privacy, provider shutdown and recovered cleanup; PARTIAL musical acceptance.** Twenty distinct fresh tracks across two listeners, real dispatcher crash/recovery, capacity refusal, mood changes, Stop and credit exhaustion verified. Observed GPU cost $0.169; no running rentals. GitHub push, production deployment, all eight CI jobs and live public/gating checks PASS.

- [x] Align standalone worker accounting and verify actual dispatcher process crash/restart: one render, identical receipt/deadline and one allowance capture.
- [x] Run two fresh independent listeners, capacity refusal, moods, Stop and credit exhaustion.
- [x] Decode complete R2 captures, check continuity/privacy, reconcile cost and verify provider cleanup. Retain initial fixture-cleanup failure and successful recovery.
- [x] Record operational limits and keep public beta/live billing off.
- [x] Owner accepted both full listening sets: “they are good.” Approval applies to the audio copies, not live deck choreography or separate individual-track ratings. Continuous hosting and venue acceptance remain separate; first-user trial and mobile release checks stay skipped.

[Execution report and evidence](ai-dj-hosted-operation.md).

## Connected library and AI DJ beta preparation — 2026-10-25

**PASS implementation, isolated browser/database/simulator verification and production migration; PARTIAL operational AI DJ beta. All eight GitHub CI jobs, website deployment and live Chromium/WebKit checks PASS.** Owner selected favorites synchronization, existing-playlist integration and AI DJ beta preparation, explicitly skipping the first-user trial and mobile release checks.

- [x] Sync account favorites across web/iPhone; preserve local favorites with explicit import and account isolation.
- [x] Extend existing private playlists to Community songs and recordings; play through the shared queue.
- [x] Verify unavailable/private tracks, concurrent saves/removals, failed requests and sign-out behavior.
- [x] Rehearse and apply the additive collection migration with backup and target checks.
- [x] Add read-only AI DJ worker/capacity/cost readiness, rehearse failure recovery and prepare the bounded qualification packet.
- [x] Record verification and remaining hosted/musical gates. No new compute or live billing authorized.

[Connected library report](connected-library.md), [beta handoff](ai-dj-limited-beta.md). Mobile installation/App Store work and first-user trial are skipped; beta activation, new compute and live billing remain off.

## Website discovery and release — 2026-10-25

**PASS implementation, GitHub deployment, full platform CI and live browser/API verification.** Owner explicitly authorized all eight improvements and GitHub push/deployment after verification, superseding the earlier no-push instruction. No new GPU spending, live purchases or AI DJ service activation is included.

- [x] Implement visual starting points and unified public Community discovery.
- [x] Extend the shared player with queue controls and browser favorites; add public credit pages.
- [x] Add public song pages, cover art and bounded browser video export.
- [x] Extend existing consent-aware feedback with a moment timestamp and opening/transition tags.
- [x] Add mobile navigation, loading/retry states and operations visibility.
- [x] Prepare a visual product tour with real workspace images and interactive decks.
- [x] Verify privacy, playback, exports, responsive screens, metrics and regression checks.
- [x] Capture launch material and record evidence.
- [x] Push through GitHub, verify deployment and anonymous production Community/audio: 166 curated songs, public feeds, real R2 playback and exports pass Chromium/WebKit.

[Release report](site-discovery-release.md).

## AI DJ beta reliability — 2026-10-25

**PASS scoped engineering qualification and provisional owner acceptance; PARTIAL production product.** Twenty distinct GPU tracks and two complete R2 captures passed Stop/credit/visibility/recovery checks. All rentals are deleted: $0.134 observed charges, 1,072.01 seconds, within $6/40 minutes. Owner: “lets call it okay for now”; real DJ samples will follow. No push, deployment, activation or live billing.

- [x] Isolate listener Stop from the shared worker and release unused allowance; recover one lost response and an unexpired lease without new generation or deadline renewal.
- [x] Add bounded continuous supervision; verify empty/repeated sweeps, deadlines and target guards locally.
- [x] Qualify twenty fresh tracks, ten per listener, full Public/Private R2 recordings and confirmed cleanup. 22/24 allowed model calls; two vocal candidates rejected, no inserted vocal.
- [x] Reconcile rental charges and model full operating costs, idle utilization and retained storage. Actual production economics remain PARTIAL.
- [x] Record owner provisional acceptance and physical landscape-deck acceptance.
- [x] Repair quiet endings found after GPU qualification; all-twenty-track offline replay and the actual Chromium problem-pair recording pass (longest quiet span 0.457 seconds). Original capture and post-fix replay evidence remain distinct.
- [ ] Rights-cleared expert demonstrations, phrase/vocal quality, continuous production-host capacity, venue evidence and owner-controlled release remain open.

[Readiness report](ai-dj-beta-readiness.md), [qualification](evidence/ai-dj-beta-20261025/qualification.json), [rental](evidence/ai-dj-beta-20261025/rental.json).

## Public cloud music and mobile deck repair — 2026-10-25

**PASS local implementation and checks; PARTIAL release.** Public cloud Improvise, Music DNA and complete AI DJ sets are available through narrow anonymous read routes. New cloud songs default to Public with an explicit Private choice; existing private songs remain private and on-device results are not uploaded. Native All songs combines all 166 curated songs and public customer results; homepage showcases include new community songs with three-row pagination. Corner-dot and jog-display collisions are fixed in the mobile deck. Jamloom 0.9.2 (15) is signed and installed. Website deployment and anonymous production catalogue/audio checks now PASS in the website release above. App Store upload and a fresh physical iPhone Community check remain NOT RUN.

- [x] Fix the shared public-read gate and keep private inputs, withdrawn songs and generation protected.
- [x] Align web/native cloud sharing defaults, preserve private pricing and add public DJ sets to Community.
- [x] Verify anonymous native loading of all 166 curated songs and real R2 audio against the final local production server.
- [x] Recheck homepage pagination/refresh, Chromium/WebKit privacy flows, native Favorites/playback, landscape and rotation.
- [x] Remove overlapping mobile deck ornaments and compact the wheel display; sign and install 0.9.2 (15).
- [x] Owner-authorized GitHub push/deployment and anonymous checks of the collection/audio endpoints used by the phone. Fresh physical iPhone observation remains NOT RUN.
- [x] Owner review of the updated physical landscape layout: “Looks clear now” on 0.9.2. Physical iPad/foldable remain NOT RUN.

[Report](public-community.md), [checks](evidence/public-community-20261025/checks.json), [native deck](evidence/public-community-20261025/deck-native-landscape.png).

## AI DJ completion resumption — 2026-10-25

**PARTIAL; fresh GPU/customer flow and owner track acceptance PASS.** The approved launch-fix replacement produced six fresh tracks, one brief vocal and two complete R2 sets; one measured bass exchange also passes a real browser replay. All rentals are deleted. Four campaign attempts used 1,252.72/2,400 authorized seconds and $0.061 in observed charge records within the combined $6; final invoice unverified. Owner accepts the tracks and reiterates occasional correctly timed voice. Two-session admission, no-charge rejection, budget/readiness checks and abandoned-queue refunds pass. The two-hour procedural/R2 run passes: 129 unique tracks, complete 2:00:04 decoded recording and cleanup. Carryover DJ allowance and a bound minimum top-up value are implemented; migrations 0027/0028 pass backup restore/rehearsal. The quote UI and complete Public/Private customer flow pass Chromium/WebKit with real R2, carryover, failed-upload recovery and natural credit exhaustion. Always-on GPU supervision/capacity, expert phrasing and physical venue/release gates remain open. No push, deployment, public activation or live billing.

[Completion report](ai-dj-completion.md), [owner feedback](evidence/ai-dj-finish-20261024/launch-fix-owner-listening.json), [cost worksheet](evidence/ai-dj-finish-20261024/operating-costs.json).


## AI DJ completion pass — 2026-10-24

Owner: “do all in one go and lets try to finish this product”. Continue local implementation, integration, endurance and release preparation; preserve no-push/no-public-activation and explicit compute caps.

- [x] Diagnose beat rejection on retained audio; known-timing and negative controls PASS. Four of six retained tracks have supported sections; all original adjacent pairs still require fallback fades.
- [x] Carry Warm/Bright/Deep through signed startup quotes, authenticated immutable batches and the renderer; default-Deep regression and WebKit customer flow PASS.
- [x] Preserve the rejected opening and prepare hash-bound, level-matched 0/15/35-second comparisons without replacing accepted audio.
- [x] Generate a new six-track opening candidate and obtain overall owner acceptance; one brief vocal and two repeats exercised. Separate vocal/phrase quality remains PARTIAL.
- [x] Exercise one real hour of procedural generation and save a complete private recording: 65 fresh tracks, 60:06.84 decoded output, bounded memory and verified cleanup.
- [x] Complete a fresh two-hour local/procedural playback and R2 recording test: 129 unique tracks, full decode, bounded memory and cleanup PASS. [Evidence](evidence/ai-dj-finish-20261024/two-hour-endurance.json).
- [ ] Qualify uninterrupted GPU service and physical venue use; local continuity does not establish these gates.
- [x] Gate generation on worker availability and authenticated renderer readiness; keep Stop, prepared playback and recovery available.
- [x] Implement purchase-linked carryover DJ allowance, bound top-up value and clear pricing; service/migration and Chromium/WebKit real-R2 flows PASS.
- [ ] Reconcile complete operating costs and qualify production capacity before paid release.
- [x] Complete fresh GPU/customer timing/vocal qualification after the approved launch fix; six tracks, one short phrase, two saved sets and cleanup PASS. Exact musical phrasing and production promotion remain open.
- [x] Update evidence, remaining owner/release gates and local commits. Implementation `5acb7d6`; [completion report](ai-dj-completion.md). Musical/venue acceptance remains explicit.

## Warm AI DJ session, timing and vocals — 2026-10-24

**PASS two-user GPU/session/R2 qualification; PARTIAL musical performance.** The approved replacement delivered six distinct 60-second tracks with fresh seeds, future energy updates, Stop and credit exhaustion, and two complete Public/Private R2 recordings (152.096 / 176.109 seconds). Test accounts, objects and database were removed; complete rental inventory is empty. Observed combined debit $0.099958 within $6, 1,037 cumulative rental seconds within 2,400; final invoice unverified. All six tracks failed the strict measured-grid gate, so the player used conservative fades and inserted no vocals or loops. Owner accepts the six clips overall, except clip 2’s beginning; its remainder is accepted. Opening repair, precise beat transitions, vocal quality, multi-hour and venue qualification remain open. No push, deployment, public activation or live billing.

- [x] Implement one warm GPU consumer with bounded internal dispatch and separate rental/job settlement.
- [x] Validate timing from audio and retain conservative handoffs when uncertain.
- [x] Implement occasional original two-word candidates, maximum two-second inserts and bounded real loops.
- [x] Recheck Stop/credit/disconnect/worker deadlines locally and Public/Private whole-recording R2 recovery.
- [x] Run the approved two-user, six-track, one-GPU qualification within the original cap; recording and cleanup verified.
- [x] Fix canonical provider URLs and recording duration after generation ends before playback drains; regression, free rehearsal and actual GPU flow pass.
- [ ] Improve and qualify beat/phrase timing on fresh generated tracks; this batch used fallback fades.
- [ ] Qualify audible brief vocals and loops; timing gates skipped them on both eligible tracks.
- [x] Capture hash-bound owner listening: all six good overall; clip 2’s opening rejected, remainder accepted. [Feedback](evidence/ai-dj-warm-20261024/retry/owner-listening.json).
- [ ] Improve clip 2’s opening and recheck it with the owner; owner identifies weak energy before roughly 15 seconds, with a much stronger section after 35 seconds. Level-matched opening comparison prepared.
- [ ] Qualify multi-hour and physical venue use before promotion; no separate transition rating supplied.

[Report and reproducible evidence](ai-dj-warm-worker.md). [Local listening page](http://localhost:8766/warm-sessions/review/). The initial provider-path failure is retained separately; the owner explicitly approved its replacement within the same budget.

## Mobile Community and Favorites — 2026-10-24

- [x] Add Community with web-aligned Jamloom examples, user-generated public songs, My songs and local mixes.
- [x] Add persistent account-isolated Favorites and on-demand playback.
- [x] Validate collection/security boundaries, iPhone/iPad simulator UI and signed release bundle.
- [x] Install 0.9.0 (13); owner confirms browsing, playback and Favorites: “Everything works.”
- [ ] Physical iPad and App Store release checks remain separate. No push or deployment.

[Implementation and evidence](mobile-community.md).

## Free-data music and AI DJ campaign — 2026-10-24

**Overall PARTIAL; owner accepts all three latest GPU house clips, with clip 1 preferred. Professional/venue qualification remains open.** The owner permits Vast.ai GPU work within existing authorized controls and prohibits paid data/licenses/musicians/APIs or expanded infrastructure. No publication or push. [Training-data registry](TRAINING_DATA_REGISTRY.md) scopes numerical EDM-CUE metadata, Groove MIDI and project-authored synthesis separately from uncleared audio. The new deterministic Autopilot baseline is locally implemented; it does not reconnect the rejected periodic FX policy or claim trained expertise.

**Owner clarification:** the product generates fresh music continuously until Stop or exhausted credits, with a distinct session per user and one automatic complete mixed recording in R2. Generated sessions default to Public; Private requires more credits and must not be published. No recording opt-in. Local-file playback is only a test harness. [Continuous-session contract and implementation](ai-dj-sessions.md).

| Task | Status | Evidence / blocker / next action |
|---|---|---|
| Local music library and conservative Autopilot | PASS technical; PARTIAL product | 114 tests and Chromium/WebKit library/transition/controller checks; [baseline report](ai-dj-baseline.md). 30-minute synthetic offline endurance PASS; human musical/venue qualification remains PARTIAL/NOT RUN |
| Free-data rights registry | PASS initial review | [Registry](TRAINING_DATA_REGISTRY.md); Raveform component provenance, Slakh underlying rights and OnAir commercial-model obligations remain unresolved and excluded |
| EDM-CUE metadata baseline | PASS experiment; no promotion | 4,285 training / 101 held-out rows; cue-prior F1 0.386 → 0.459 versus fixed phrase-grid proxy. Duplicate validation/test counted once; full collaborator independence remains unverified |
| Original club studies and controlled audio comparisons | PASS technical; owner feedback PARTIAL | 27 short WAV studies with stems/events/sections/seeds, including hash-checked CC0 recorded-drum pairs and a separate motif seed. Matched levels, no clipping; 186 MiB retained |
| Integrated AI DJ set recording | PARTIAL | Automatic capture, pause/resume, authenticated private R2 saving, persisted retry, named playback/download and deletion implemented; real Chromium/WebKit provider checks PASS. Generated Public/Private sessions now save automatically through the real R2 adapter; failed uploads retain session identity and privacy after reload. Progressive upload now passes real R2 and Chromium/WebKit large-transport checks; two-user real GPU dispatch and complete R2 capture now pass the warm-worker qualification above; multi-hour capture remains unqualified. [Current report](ai-dj-streaming-recordings.md). [Session policy](ai-dj-session-policy.md). [Saved-set report](ai-dj-saved-sets.md). [Report](ai-dj-sessions.md) |
| Demonstration recorder and explicit hold intent | PASS implementation; expert data NOT RUN | Existing 30-second recorder exports explicit hold/action reasons linked to actual transport frames and WAV hash. Chromium/WebKit capture, stems, withdrawal and failure checks pass; private unreviewed status retained |
| Groove MIDI timing/velocity experiment | PASS experiment; candidate NOT QUALIFIED | 1,097 training / 40 held-out performances, separate drummers. Velocity MAE 29.54 → 26.16; timing MAE 22.07 → 22.28 ms worsened. No retuning or promotion |
| Continuous original generation and credit-backed session queue | PARTIAL product; local rolling pipeline PASS | Signed quotes, two-track preparation, fresh seeds, immutable reservations and future energy updates tested. Three actual procedural renders feed the rolling deck and one mixed capture. Local child deadlines/Stop and settlement PASS; ACE adapter mocked only. Lease/watchdog recovery, customer APIs and generated-session R2 capture now pass local checks. Fresh three-track GPU inference and downloaded-track automatic playback now pass technical checks. Two-user warm GPU dispatch now passes the qualification above; ongoing production supervision and transition-specific quality remain open. The owner accepted the earlier three-track batch. [Report](ai-dj-rolling-worker.md) |
| Original generation model and learned DJ policy | NOT RUN | Train only where qualified data and an experiment justify it; do not relabel deterministic or synthetic behavior as expertise |
| GPU campaign | PARTIAL | Latest warm qualification: six distinct tracks and two full R2 recordings PASS; $0.099958 combined observed debit, all rentals destroyed. Owner accepts the clips except clip 2’s opening; beat transitions and vocals remain unqualified. Earlier two trials produced ten outputs. Earlier three-track qualification: first host failed startup; authorized replacement produced three fresh 60-second tracks in 2–5 seconds each after warmup. All rentals destroyed. Combined observed qualification debit $0.066081 within $6; final invoice unverified. Owner selected earlier clips 1/5 and refinement clip 3; latest three clips accepted, with clip 1 preferred |
| Listening and production promotion | PARTIAL six-track owner acceptance: clip 2 opening rejected; promotion NOT RUN | Owner: “okay, not perfect but a good start.” First GPU clips 1/5 accepted; remaining four rejected. Refinement clip 3 selected; other refinement clips not rated explicitly. Latest qualification clips 1–3 all accepted, clip 1 best. No numeric scores, separate transition rating or automatic model promotion |

**Earlier three-track GPU and recording increment:** Three fresh GPU tracks and 175.98-second unattended mixed playback PASS technical. The owner-authorized replacement stayed inside the original $6 and cumulative 40-minute limits; complete inventory is empty, observed total debit $0.066081 (not final invoice). Progressive 5 MiB recording parts replace the generated-session 60-minute/96 MiB whole-recording buffer; one verified named R2 object, Public/Private identity and interrupted-prefix recovery are implemented. Chromium/WebKit 101 MiB transport/reload tests, real R2 multipart verification, customer flow, 9 storage / 15 session / 118 site / 165 shared-web / 25 Python tests and typecheck/build/audit PASS. Migration 0025 applied after verified backup. Persistent customer GPU dispatch remains unfinished. Owner listening PASS for the three tracks; transition-specific, multi-hour real-time recording and venue qualification remain NOT RUN/PARTIAL. No launch activation, push or deployment. [Report](ai-dj-streaming-recordings.md).

**Owner listening and vocal direction:** “all are acceptable. 1 is the best” for the three new house clips. Clip 1 is the preferred musical direction, while each session must continue using fresh music and seeds. Add occasional brief original vocals (a couple of words) and sometimes rhythmically loop them; keep the set predominantly instrumental. [Hash-bound owner feedback](evidence/ai-dj-customer-flow-20261024/gpu-retry/owner-listening.json).

- [ ] Qualify occasional short vocal phrases and musically timed repetitions: implementation and local timing/length tests now PASS; fresh GPU and listening checks remain. See the warm-worker increment above.

**Earlier failed GPU attempt:** First host never became usable; zero outputs, independent shutdown and empty inventory confirmed. The authorized replacement above supersedes its generation blocker, while [original failure evidence](evidence/ai-dj-customer-flow-20261024/gpu/execution.json) remains preserved.

**Earlier customer flow and shutdown increment:** Session APIs, Public/Private automatic saving, upload recovery, durable leases and shutdown/cost evidence passed local procedural-render and R2 checks. Migration 0024 applied after backup. At that point the paid qualification had failed startup and progressive recording was unfinished. [Report](ai-dj-customer-flow.md).

**Earlier rolling worker increment:** Bounded original-track worker, sequential player input, retained prepared music on direction/Pause changes, and future-batch energy implemented. Real local rendering/ledger/Chromium recording checks, 118 site tests, 12 session checks, 4 Python checks and TypeScript PASS. Existing Chromium deck/performance/Autopilot/automatic-recording regressions PASS with isolated audio output. Native audio clock probe FAIL on this host; WebKit rolling playback, GPU inference and human quality remain NOT RUN. No paid compute, customer activation, push or deployment. [Evidence](ai-dj-rolling-worker.md).

**Earlier session pricing/sharing increment:** Public-default setup and private premium disclosure, bound wallet reservations, public listing/playback exclusion rules and owner withdrawal implemented. Chromium/WebKit setup and private-R2 regression checks PASS. Start remains disabled until the rolling renderer and cost/shutdown adapter are connected; no customer credits or paid compute used. [Evidence](ai-dj-session-policy.md).

**Earlier automatic saved-set increment:** Recording starts with playback; Pause/Resume keeps one take; signed-in completed test sets save privately in R2 with persistent retry, named playback/download and deletion. 118 site tests, 163 web tests, eight PostgreSQL service checks, Chromium/WebKit recording and real-provider checks, production build, bundle audit and production route closure PASS. Generated Public/Private choices and credit billing were unfinished at that point. [Evidence](ai-dj-saved-sets.md).

**Earlier naming increment:** party/venue name required before Start, safe named audio/details downloads, session title in recording receipt, named private R2 download support; local-file test controls clarified. 118 site tests, 161 web tests, final filename-boundary checks and Chromium/WebKit naming/recording checks, build and bundle audit PASS; hosted saving was unfinished at that point.

**Earlier storage increment:** local mixer recording, finite-duration selector removal, private `jamloom-ai-dj-sessions` bucket and multipart storage adapter. 276 unit tests, Chromium/WebKit suite, TypeScript, production build, bundle audit and real R2 multipart check PASS. Continuous generation and automatic session saving remained open at that point. [Evidence](ai-dj-sessions.md).

## AI DJ correction and licensed training sources — 2026-10-24

**Owner musical acceptance FAIL; training readiness PARTIAL; new model training NOT RUN. Local only.** Blood Club was a quality reference, not playback/training material: private route and preparation command removed, preview derivatives deleted, original preserved. Rejected periodic FX and unattended transitions removed; manual controller retained with Autopilot unavailable. EDM-CUE MIT cue metadata staged (309 KB, pinned hashes); GCX House/Techno and Rights Foundry identified as commercial music licensing leads. 112 unit tests, typecheck/build/bundle audit and Chromium/WebKit controller/audio checks PASS. No reviewed full DJ-action corpus, paid compute, outreach, push or deployment. [Source decisions, acquisition brief and evidence](ai-dj-training-sources.md).

- [x] Remove reference playback and unqualified automatic performance.
- [x] Research licenses and stage eligible cue metadata without large downloads.
- [ ] Acquire cleared audio/stems and expert timestamped DJ decisions, including no-op examples.
- [ ] Train and evaluate the decision model on independent sources/sessions; pass blind listening.
- [ ] Qualify original club generation separately, then reconnect nonstop Autopilot.

## AI DJ performance deck and party reference — 2026-10-24

**Local implementation and technical checks PASS; musical qualification PARTIAL. Not pushed or deployed.** Modern jog-wheel controller with eight pads per deck, real loops/rolls/cues/backspin, timed filter/echo/nudge moves, channel EQ/faders and visible automatic bass exchange. Slow selections removed; three private 80-second Blood club excerpts provide the requested party reference (3.7 MB total, original untouched, no upload). 112 tests, typecheck/build/audit, Chromium/WebKit playback and eleven-action PCM checks pass. Production routes stay closed and private audio is absent from build traces. Human listening, verified beat grids, venue/endurance and live generation remain NOT RUN. [Scope, resource checks and evidence](ai-dj-performance.md).

## AI DJ local prototype — 2026-10-24

**Local implementation and technical checks PASS; overall product quality PARTIAL. Not pushed or deployed.** Prepared-bank autopilot, real animated decks/crossfades, energy/mood and vocal spacing, shared tone/echo controls, supported direction commands and planned endings are ready at http://localhost:3000/ai-dj. 110 website tests, typecheck, build, bundle audit and Chromium/WebKit playback/responsive/accessibility/recovery checks pass; Chromium also verifies an unattended transition and spaced vocal playback. Production page/audio routes return 404. Human listening, verified beat/key/loudness quality, 30–60 minute/venue endurance and generation-ahead remain NOT RUN. No paid compute started. [Scope and evidence](ai-dj-local-prototype.md).

## Homepage galleries: local review only — 2026-10-24

**PASS locally; not pushed or deployed. Owner handles batch pushes from now on.** Both Made with Improvise and Made with Music DNA show three responsive rows per page, independent pagination and product-correct collections. Added “Your next song could be here” with both creation links. Chromium/WebKit, typecheck, filters, pagination and scoped accessibility checks pass. Localhost remains running at http://localhost:3000 for owner testing. [Evidence](homepage-three-rows-20261024.md).

## Homepage Improvise collection — 2026-10-24

**Implementation, local browser checks and deployment PASS.** Replaced the empty community query on the homepage with the existing 56-song Improvise listening collection, accurately titled “Made with Improvise.” Pagination, filters, real muted playback, Chromium/WebKit rendering, scoped accessibility and production build pass. Actual community songs remain on the Improvise page; privacy and launch gates are unchanged. [Evidence](homepage-gallery-20261024.md).

## Website product clarity — 2026-10-24

**Implementation, local browser checks and hosted publication PASS.** Local Remixes is distinct from Improvise in the hero, homepage, shared navbar and public launch page, with a direct free workspace link. Actual deck/practice/song previews replace the misleading text-heavy images. Six clear product choices, short descriptions and existing interactive demos remain responsive. 104 website tests, typecheck, build, bundle audit, Chromium/WebKit at 1280/390/320 and focused Axe checks PASS. GitHub deployment `bd07ad1e` is live: anonymous Local Remixes access and all four image hashes verified. Mobile work is paused at the owner’s request. [Evidence](homepage-20261024.md).

## Native Music DNA web alignment — 2026-10-24

**Implementation and physical iPhone PASS; simulator report PARTIAL.** Removed the manual musical-direction controls and separate local composition entry from Music DNA. Favorites now use removable rows, automatic local saving, and the shared web song service; practice tracks join the same list. Optional Apple Music and YouTube imports and earlier saved recordings remain available. Two physical iPhone UI checks pass; seven simulator unit checks and three simulator UI cases pass, but Xcode report finalization stalled. 0.8.0 (12), including aligned privacy declarations, is installed; signed archive/export and bundle audit pass. App Store Connect Data Collection is completed, published and verified after reload. [Release ledger](release-completion-20261024.md).

## Release follow-through — 2026-10-24

**Overall PARTIAL.** Account-deletion initiation and vocal-balance correction implemented and locally checked. TestFlight preparation, actual Apple sandbox receipts, bounded hosted requalification and human/hardware evidence remain separate. [Current release ledger](release-completion-20261024.md).

## Native music discovery — 2026-10-24

**Implementation and physical iPhone PASS.** Music DNA now suggests songs and artists while typing without an Apple Music account, retains optional personal Apple Music import, and imports public/unlisted YouTube Music playlists through the shared exact catalogue matcher. Existing favorites are preserved. The live production API and 103 website tests pass; native contract checks pass (22, one optional server test skipped). All five physical iPhone checks pass; signed 0.7.0 (9) is installed and open. Four iPad simulator cases pass, but Xcode report finalization stalled (PARTIAL artifact). Spotify import stays disabled under provider policy. App Store draft 0.7.0 is saved; its icon awaits the first uploaded/processed build. [Current evidence and remaining gates](completion-followthrough.md).

Disk cleanup: PASS, removed 23.53 GB of unused npm package-download cache; free space rose from 3.11 GB to 27.82 GB during the check. Source, installed dependencies, recordings, models, credentials and release evidence preserved; Git status/index unchanged by cleanup. [Receipt](evidence/project-completion-20261023/disk-cleanup-20261024.json).

## Remaining-work follow-through — 2026-10-23

**Overall PARTIAL.** The owner's “complete all those” instruction covers the eight remaining workstreams. [Current completion ledger](completion-followthrough.md) is authoritative for their present status; earlier dated entries below retain historical evidence and may describe superseded blockers. Native cloud Music DNA, Apple Music import and production Apple verification are implemented. The approved qualification ended with three songs completed and one jazz safety failure; cleanup and shutdown passed, and the maximum-library follow-up was not started. Jamloom App Store draft, English listing and three credit prices are saved; no submission. Credit purchases and public generation remain closed.

## Project completion campaign — 2026-10-23

Owner: “lets do all of these and complete all of them”. This supersedes the earlier pause for the listed website/Mac releases, iOS qualification and prepared $3 diagnostic run. Evidence requirements remain unchanged. The original four-request allowance is exhausted. The owner separately approved one additional 30-second reggae diagnostic, one worker, 20 minutes and $3 maximum; no further requests or unlimited spending are authorized.

| Workstream | Status | Current action / completion requirement |
|---|---|---|
| Improvise hosted reliability | PARTIAL; previous trial FAIL | Bounded trial finished: 3/4 songs PASS, reggae FAIL in voice conversion; worker stopped and prior image restored; new diagnostic image published; separately approved reggae diagnostic PASS, shutdown/cleanup/rollback PASS; earlier intermittent failure remains unreproduced |
| Music DNA coverage and scale | PARTIAL | PASS bounded 5,000-favorite planning and browser transport; retain every genre, interpret up to 12 new tracks per take; worker published; human calibration and hosted maximum-size inference pending |
| Production generation and economics | PARTIAL | Reconcile provider cost evidence and validate purchases/recovery before activation |
| Website and Mac release | PASS | PASS Pro 1.1.0 publication, actual isolated upgrade and production website; all eight final implementation CI jobs PASS on 72a9f50d |
| iOS qualification | PARTIAL | PASS 27 new physical iPhone checks, shared professional console, saved-mix bridge and release archive; signed 0.4.1 installed; owner visual acceptance PASS; all nine iPad UI flows have passing evidence across the corrected runs; physical iPad/Duo NOT RUN |
| Launch operations | PARTIAL | PASS email inbox/readability, 10 live R2 gates and real hourly cleanup invocation (HTTP 200) |
| Independent quality and research | NOT RUN | Existing review packets remain available; independent ratings and permissioned expert data cannot be fabricated |

Evidence: [completion work](project-completion-20261023.md). Historical dated sections below retain their original results; later evidence supersedes their completion status.

## Improvise final quality and hosted verification — 2026-10-23

**PARTIAL:** Local technical checks and owner approval of the four final songs pass. Hosted qualification **FAIL:** jazz and acoustic completed, while reggae and EDM failed with an opaque pipeline error. **PASS:** all credit settlements, full failed-job refunds, worker shutdown, ten temporary-object removals and rollback to the previously qualified image. The resumed session verified the endpoint remains disabled with no active jobs. Both local reproductions with hosted voice settings and the diagnostic image build pass; hosted failure remains unreproduced. Another bounded paid trial is prepared and awaits approval. Website deployment excluded. [Report](improvise-finish.md).

## Improvise automatic rhythm integration — 2026-10-23

- [x] **IMPROVISE-RHYTHM-ACCEPT — PASS, sample-specific owner listening:** “Better fit, same recognizable voice” for the reggae/funk rhythm auditions. [Exact feedback and audio hashes](evidence/improvise-rhythm-integration/owner-feedback.json).
- [x] **IMPROVISE-RHYTHM-AUTO — PASS, local technical:** Automatic confident final-word selection, bounded beat fitting and optional word replies integrated into the shared local/worker pipeline. Original timing and other arrangements remain available; selection varies with history. Source metadata/hash bounds, overlap/headroom checks, safe transform fallback and source-inclusive completion retained. Thirty-seven tests and 12 real automatic mixes across three styles pass, including the website's receipt gate. [Report](improvise-rhythm-integration.md).
- [ ] **IMPROVISE-RHYTHM-RELEASE — PARTIAL:** Local matrix and four fresh owner-approved songs now pass. Hosted qualification failed (two of four completed); the previous image is restored and workers are disabled. Both local reproductions and diagnostic image checks pass; another hosted diagnostic trial awaits approval. Website deployment remains excluded. [Current report](improvise-finish.md).

## Improvise rhythm listening experiment — 2026-10-23

- [x] **IMPROVISE-REGGAE-LISTEN — PASS, relative improvement:** Owner says revised reggae B fits reggae better. This is specific to the controlled sample; broader genre/naturalness and full-flow lyrics remain unqualified. [Feedback](evidence/improvise-rhythm/owner-feedback.json).
- [x] **IMPROVISE-SOURCE-FIT — PASS, owner-reviewed final samples:** The owner approved the rhythm comparison as a better fit with the same recognizable voice, then all four final reggae/jazz/EDM/acoustic songs as sounding good and making sense. Earlier EQ-only trials remain failed evidence; current acceptance applies to the final songs, not every possible input. [Current report and exact feedback](improvise-finish.md).

## Improvise reggae phrasing and stronger recording treatment — 2026-10-23

- [x] **IMPROVISE-REGGAE — PASS, local technical:** Replaced generic soul/legato reggae singing direction with syncopated reggae phrasing; refined reggae lyric instructions. More detailed source EQ and stronger bounded compression retain original recording, pitch and duration. Forty-four focused tests, 30 mixes, one controlled fresh song, two full local studio runs and Chromium/WebKit playback of all 24 review files pass. [Report and receipts](improvise-reggae-revision.md).
- [x] **IMPROVISE-REGGAE-QUALITY — PASS, owner-reviewed final reggae:** Revised phrasing was preferred in the controlled comparison; the owner now approves the fresh complete reggae song including singing, source blend and lyrics. Broader automated coverage passes; universal genre quality is not inferred. Hosted status is tracked above. [Current report](improvise-finish.md).

## Improvise recording tone and level — 2026-10-23

- [x] **IMPROVISE-TONE — PASS, local implementation/technical checks:** Gentle source EQ, dynamics and room treatment plus local backing/vocal level matching; no voice replacement or pitch/formant/time shifting. Thirty same-placement A/B pairs preserve backing and original files. Fourteen arranger, seven studio-flow and twelve worker tests PASS. [Report and listening comparisons](improvise-tone-matching.md).
- [x] **IMPROVISE-TONE-LISTEN — CLOSED, superseded; FAIL for the historical EQ-only method:** Owner heard no difference in the two tone-treatment A/B rounds. This historical result remains failed; the later rhythm-based method and four final complete songs are accepted under IMPROVISE-SOURCE-FIT. [Original feedback](evidence/improvise-reggae-revision/owner-feedback.json).

## Improvise product explanation — 2026-10-23

- [x] **IMPROVISE-COPY — PASS, local:** Clarified that the recording inspires the song and is audibly blended into it; whole short clips, phrases or loops are selected to fit. Hero, capture guidance, creation explanation and page metadata now describe both parts, without suggesting a separate meaning-only mode. Chromium/WebKit at 1280/390/320px and TypeScript PASS. Copy-only change; no new generation or deployment.

## Improvise public listening gallery — 2026-10-23

- [x] **IMPROVISE-GALLERY — PASS, local:** Connected all 56 already-published Improvise samples to “Made with Improvise,” with an introductory listening link, language/genre filters, six-row pagination and downloads. Community/account songs remain separate. All 56 existing R2 files respond with valid WAV headers; Chromium/WebKit desktop/mobile traverse every sample, filter/reset, play real audio muted and pass accessibility/overflow checks. Six public-sample boundary tests and TypeScript PASS. No new uploads, generation, schema changes or deployment. See `docs/progress.md`.

## Improvise recording integration — 2026-10-23

- [x] **IMPROVISE-BLEND — PASS, local implementation/technical validation:** Whole short recordings, phrases and non-speech excerpts can become single calls, returning hooks or beat-spaced loops. Several crops are tried; source-free fallbacks now fail instead of settling credits. Source/output-bound receipt validation, private storage and failed-job refunds pass in disposable PostgreSQL. Thirty mixes across five existing song styles preserve surrounding PCM and originals. [Behavior, evidence and release order](improvise-blending.md).
- [x] **IMPROVISE-BLEND-QUALITY — PASS, owner-reviewed final samples:** Rhythm fitting and optional word replies supersede the initial tone-only attempts. Owner approves all four final complete songs; 138 matrix mixes and 142 real receipts pass technical checks. Initial imperfect and rejected trials remain recorded. Hosted status is tracked above; website deployment remains excluded. [Current report](improvise-finish.md).

## Improvise workspace and local-remix naming — 2026-10-23

- [x] **IMPROVISE-UI — PASS, local:** Improvise now uses the capture/direction layout of the local remix workspace, with record/import, preview, quick styles, all 23 genres and singer selection. Removed the requested recording/upload permission checkbox; explicit final Generate confirms sending the source. Credit quote, public/private choice and public-sharing confirmation remain intact. Older Voice studio is labelled Local remixes with a return to Improvise; saved mixes and the local engine are retained. Chromium/WebKit synthetic recording, import/normalized upload, selections, public/private/price/recovery/cancellation, responsive/accessibility and navigation checks PASS. TypeScript, two focused tests, asset build and audit PASS. Website/native publication, real provider generation and physical microphone checks NOT RUN. See `docs/progress.md`.

## Consistent website navbar — 2026-10-23

- [x] Navbar order— PASS, local: Improvise → Music DNA → DJ Studio → Live DJ → Learn to DJ → Account. Rebuilt studio/Academy assets; Chromium verifies the order on home, both studios and an Academy lesson. Deployment NOT RUN.

- [x] **SITE-NAV-SIMPLE — PASS, local:** Removed Pro and Pricing from the shared main navbar; five product links and Account remain. Chromium/WebKit verify home, both studios and Academy at desktop/mobile sizes; rebuilt assets and bundle audit PASS. Deployment NOT RUN.

- [x] **SITE-NAV — PASS, local:** One shared product-link list and header styling across the site, hosted Performance/Voice studios and Academy lesson/offline pages. Studio shortcuts, saved mixes, privacy and mode indicators remain separate. Chromium/WebKit pass 27 routes at 1440/390px, cross-product and home navigation, local studio controls, header accessibility and fullscreen return. TypeScript, integration unit test, asset preparation and bundle audit PASS. Website deployment, audio generation and native app rebuild NOT RUN. Details in `docs/progress.md`.

## Voice studio navigation — 2026-10-23

- [x] **STUDIO-NAV — PASS, local:** Navbar and brand links explicitly open `index.html` instead of the directory URL that returned 404 on the hosted-site router. Native Pro keeps its existing external Improvise destination. Chromium/WebKit verify Voice studio, saved-mixes heading, brand links and return to the deck without page errors. Studio/Academy asset preparation and bundle audit PASS. Website deployment and native app rebuild NOT RUN.

## Detachable studio windows — 2026-10-23

- [x] **STUDIO-WINDOWS — PASS, local implementation and software verification:** Full deck, keys/instruments, rhythm pads, sampler, voice response and headphone controls detach into concurrent desktop windows sharing one session. Closing or returning panels preserves controls and loaded tracks. Access restrictions, keyboard focus, recording, sequencer, MIDI lookup, recovery and Academy navigation follow the moved controls. Chromium/WebKit multiwindow, instrument capture/download, lifecycle, popup-block, accessibility and mobile checks pass; the native Mac preview passes shared playback, actual focus, resize and sandbox checks. 152 web tests, 3 desktop tests, TypeScript and asset audit pass. Main studio must stay open. Publication, updated installer and new physical qualification NOT RUN. [Report](studio-windows.md).

## Expanded Pro console and Academy acceptance — 2026-10-23

- [x] **PRO-009 — PASS, local implementation and software verification:** Basic retains its controls; the requested playback-permission prompt is removed from Basic/Pro/Academy. Pro gains a distinct digital console, stacked real waveforms, eight cues per deck, four pad modes, fractional loops/rolls/jumps, manual grids, loop editing, slip reverse, tempo-linked echo and channel meters. Saved sets retain the new settings and read older scenes without dropping hidden cues. Chromium/WebKit playback, recovery, accessibility, responsive/fullscreen and Academy smoke checks; 151 web unit tests, Mac app checks, TypeScript and bundle preparation pass. Two recording timestamp anomalies were correctly rejected; the final isolated Mac run passes, and both failures are retained in evidence; physical qualification and publication of this expansion are NOT RUN. [Report](pro-deck-expansion.md).
- [x] **ACA-ACCEPT — PASS, owner product acceptance:** “I accept academy.” Recorded independently from unmeasured human learning, accessibility and physical-device checks. [Receipt](evidence/academy-release/owner-product-acceptance.json).

## Public Performance Studio — 2026-10-23

- [x] **STUDIO-ACCESS — PASS, local:** Full console visible without purchase; free Basic accepts personal tracks, Pro demo uses verified practice music, paid Pro unlocks personal sources and partner music. Direct Open Studio navigation, persistent mode choice, safe switching, sample-pad/phrase demonstrations and offline demo fallback implemented. PASS: Chromium/WebKit desktop/mobile flows, accessibility, real Chromium offline Basic/demo, 21 focused unit/site/PostgreSQL checks, TypeScript and audited bundle. Paid browser state uses fixtures; fresh Stripe delivery, desktop repackaging and website deployment NOT RUN. [Report](studio-access.md).

## Richer Music DNA sound profiles — 2026-10-23

- [x] **DNA-029 — PASS technical completion qualification:** Safer whole-playlist matching (86/182 exact matches; 95 explicit review entries, one repeat), large request/result limits, worker packaging and exact owner-reviewed jazz verdict are implemented. PASS: 59 site tests, TypeScript, 67 Python tests, desktop/mobile/browser checks, real local 140-second song/credits/privacy, published Linux worker and two real CUDA songs (140/100 seconds, different approved identities). Public R2 samples verified; one-worker trial shut down and cleaned up in 9m36s, conservative cost bound $0.62 against $3 approval (provider billing pending). Local voice pool enabled. Website/ongoing paid service, Spotify and paid SoundCloud deferred; owner listening PASS for “Rise from the Ashes” (heavy rock and natural throughout). Broader classifier calibration and listening for the two hosted samples remain explicit limitations. [Report](music-dna-completion.md).

- [x] **DNA-028 — PASS, implementation/regressions/local model planning; NOT RUN, release/listening:** Every identified favorite gets a confidence-aware sound interpretation. Compatible groups guide composition and singer captions, with enforced tempo bounds and explicit unknown/failure handling. Saved owner-private descriptions are reused across local/hosted requests with model/version/genre binding; existing database storage is sufficient. Actual model: ten named songs described, twenty unknown controls preserved; two validated takes reused all 30 profiles and selected different sound groups. 57 Python tests, 30 site integration/process tests and TypeScript pass. No new audio, paid compute or publication. [Report](music-dna-sound-profiles.md).

## Full public listening collection — 2026-10-23

- [x] **DNA-027 — PASS, local implementation/database; PARTIAL, catalogue coverage; NOT RUN, release/audio:** One-click whole YouTube playlist import follows every page, automatically matches songs, reports progress/provider waits/unmatched entries, and preserves favorites on cancellation/failure. Up to 5,000 favorites now persist and reach composition; genre totals and batched language evidence use the full matched list. Songwriting uses 12 bounded examples with full-list constraints. Real 182-entry scan: 77 unique matches, one repeat, 104 unmatched. Real 30-favorite local model plan passes; browser, API, PostgreSQL and worker tests pass. Reviewed production migration 0020 applied after backup/restore rehearsal. Publish the updated worker before website deployment; existing generation/credit switches remain disabled. No paid compute or new audio render. [Report](whole-playlist-taste.md).

- [x] **DNA-026 — PASS, local:** Renamed the single Music DNA gallery to “Made with Music DNA.” Updated browser selectors; Chromium confirms exactly one gallery with the new heading and loaded songs. Website deployment NOT RUN.

- [x] **DNA-025 — PASS, local:** Removed the duplicate “Made with Music DNA” examples section from `/music-dna`; “Listen to all songs” remains the main listening collection. Updated affected browser checks. Chromium/WebKit verify the duplicate is absent, remaining R2 playback/seek/download checks pass, and layouts fit 1280/390/320px without page errors. No storage changes; website deployment NOT RUN. See `docs/progress.md`.

- [x] **DNA-024 — PASS, local:** Homepage Music DNA chapter now replaces its screenshot with four playable original songs in a 2×2 grid, labelled “Made with Music DNA.” Back/Next cycles the public Music DNA samples and stops the previous audio. Full DNA showcases and the DNA community list are removed from the homepage; full-collection links lead to `/music-dna#public-songs`. Other product sections stay intact. Chromium/WebKit checks pass for all 98 preview samples, back/next, real muted playback, single-player behavior, load-error recovery, full-collection navigation, accessibility and layouts down to 320px. TypeScript PASS. Website deployment NOT RUN. See `docs/progress.md`.

- [x] **DNA-023 — PASS, local:** Listening collection on homepage, Music DNA and `/listening` now uses six rows per page, with Previous/Next and page counts above and below the grid. Responsive columns give 18/12/6 songs at desktop/tablet/mobile test widths. Earlier examples use the same paging. Filters and column changes reset to page 1; all 154 song IDs are reachable exactly once. Chromium desktop/tablet and WebKit mobile traversal, filter/reset, boundary controls, accessibility, overflow, page-error and TypeScript checks PASS. Community/account server pagination stays unchanged. Website deployment NOT RUN. See `docs/progress.md`.

- [x] **DNA-022 — PASS, local:** Homepage and Music DNA expose all 154 approved listening samples, newest first, with filters and a visible count. Six-row pagination now supersedes the initial full-list rendering (see DNA-023). Removed the 12-card showcase limit; added “Listen to all songs” jump links and placed the full collection before the nine earlier examples. Anonymous Chromium desktop/WebKit mobile checks confirm exact ID parity with the listening API, filters/reset, jump links, real R2 playback, accessibility and no horizontal overflow/page errors. TypeScript PASS. Audio remains `preload="none"`. Website deployment NOT RUN; no storage or database changes. See `docs/progress.md`.

## Variable song lengths — 2026-10-23

- [x] **DNA-021 — PASS, implementation/local validation/storage/schema:** New Music DNA songs vary from 1:40–2:20 and Improvise from 30–45 seconds, chosen once per request and preserved on retries. Duration-aware lyric prompts, worker receipts, placement/separation and storage limits are connected. 67 Python tests, TypeScript, cloud/audio/PostgreSQL regressions and actual 140/45-second Mac renders pass. Both samples verified in R2/public gallery; desktop/mobile playback passes. Production migration 0019 applied after backup/restore verification. **Release NOT RUN:** updated worker must publish before the website deploys; new endings await listening. [Report](song-duration.md).

## Public song filters — 2026-10-23

- [x] **DNA-020 — PASS, local:** Language and Genre selectors, combined filtering, Clear filters and empty states across homepage, Music DNA, Improvise and listening galleries. Community filters and options cover all eligible songs before pagination, excluding private/withdrawn/unsettled songs and other products/billing environments. Nine earlier examples now include genres from their saved plans. Real PostgreSQL/API regression tests, TypeScript, Chromium desktop (1280px), WebKit mobile (390px), filter accessibility and overflow checks pass. Browser community data uses a 27-song fixture; showcase/examples use actual manifests. No migration needed; website deployment remains owner-controlled. See `apps/site/tests/dna-commerce.test.ts` and `docs/progress.md`.

## Active five-item music follow-through — 2026-10-23

- [ ] **MUSIC-FOLLOW — PARTIAL musical qualification:** Five lyric failures repaired; live YouTube selection and owner-plan research training completed (held-out loss 1.381 → 0.659, unpromoted). The owner accepts the full-song sound and revised distinct/natural singer pairs. DNA-029 now passes actual local 140-second and CUDA 140/100-second song/credit/storage flows with portable approved identities. The exact owner-reviewed German jazz verdict is honored, and the owner approves “Rise from the Ashes” as heavy rock with natural singing throughout. General classifier calibration, maximum-size uncached inference timing and listening for the two hosted samples are not yet proven. Spotify and paid SoundCloud remain owner-deferred. [Current completion evidence](music-dna-completion.md); [earlier evidence](song-follow-through.md).

## Local music coverage and vocal variety — 2026-10-23

- [x] **DNA-015 — PASS, listening gallery/storage:** Completed test takes are verified in R2 and listed at `/listening`, including rejected takes with clear labels. Desktop/mobile Chromium and WebKit playback, seeking and downloads pass. Website deployment remains owner-controlled. [Report](music-validation.md).
- [ ] **DNA-016 — PARTIAL, broad musical coverage:** Finished local 73-case baseline: 57 completed / 16 failed; 111 takes stored in R2. All 23 Improvise styles completed. DNA baseline: 34/50 completed, 11 style rejections, five lyric-plan failures. The five lyric failures now produce full audio (ten extra takes); 35/50 requests pass the automated style screen, 15 remain flagged. One jazz rejection is explicitly contradicted by owner listening. Not every language/genre combination or fluent-language acceptance. [Evidence and limits](music-validation.md).
- [ ] **DNA-017 — PARTIAL, singer variety:** Caption-only casting failed owner listening. Owner accepts the two reference-guided City Lights auditions as different, natural singers. New local DNA/Improvise plans select these pinned synthetic references and preserve them across retries. Four further auditions failed distinctness (owner hears two repeated pairs); they remain excluded. Two isolated-vocal follow-ups also failed owner distinctness despite technical/style/R2 passes. Three direct vocal-identity conversions completed on MPS and are stored in R2/gallery. Owner accepts all three as natural, with voice 1 different and voices 2/3 alike: two perceived groups, not three accepted singers. Local normal-generation conversion is implemented behind an off-by-default flag; a 120-second CLI trial now passes technically, but the owner accepts full-song sound and continuity; the whole website deadline remains unqualified. Two further female conversions sound natural but like the same singer to the owner, at the earlier settings. The revised pair with shorter references and stronger guidance is owner-approved as different, natural singers. Their approved settings are wired into the gated local candidate pool; automatic conversion remains off. Wider identity and cross-genre/language quality remain open. Hosted reference packaging/release is not enabled. [Report](music-validation.md).

- [x] **DNA-018 — PASS, public song collection:** Owner approved all 135 stored test songs for public presentation, including similar voices. The collection now contains 154 songs including subsequent research takes, whose listening judgments remain separate. Homepage and Music DNA include the full R2-backed collection, language/style filters, 12-song batches, playback and downloads. Chromium desktop/WebKit mobile and TypeScript/API checks pass; website deployment remains owner-controlled. [Report](music-validation.md#public-song-collection).

- [x] **DNA-019 — PASS, public service recovery:** Saved-song and catalogue reads work locally without enabling generation. Homepage Aurowall uses 72 public CDN URLs with no partner API/Pro dependency; VisitorPing makes no local requests. Desktop Chromium/mobile WebKit show no console or HTTP errors across home → Music DNA; 77 unit tests, build and client-secret audit pass. [Report](public-service-recovery.md).

## Hosted songs and credits — 2026-10-23

- [x] **HOSTED-007 — PASS, migration and release preparation:** Production migration 0018 applied after verified PostgreSQL 18 backup/restore; repeat no-op. Vercel production settings, separate disabled live song-credit webhook, R2 production origins and Pro cron capability verified. Purchases/generation remain disabled; website not deployed. Standing migration authorization recorded in AGENTS.md. [Report](song-finish.md).
- [x] **HOSTED-008 — PASS, hosted feedback ingestion:** Owner-consented live song plans now feed the existing local research trainer through an operator-run synchronizer; receipt checks, sandbox exclusion, withdrawal and 20-second consent expiry pass. Real collector found zero eligible ratings; demonstrated learned improvement remains NOT RUN. [Report](song-finish.md#hosted-feedback-to-research-training).
- [x] **HOSTED-009 — PASS, bounded first-try startup:** A new approved $1 trial accepted the first submission without manual reconciliation, prewarming or scaling changes after submission. Verified heavy-rock song, 67.570-second execution / 227.434-second queue; workers disabled, temporary objects removed and no held credits. This is one successful startup, not a capacity guarantee. [Receipt](evidence/song-validation/startup-receipt.json).


- [x] **HOSTED-005 — PASS, reliability repairs and worker publication:** Singer captions retain essential controls below 512 characters across all 25 families / 50 languages; serial audio checking, one interruption retry on existing audio, safe persistent failure reasons and full refunds. 36 Python / 71 site / 12 provider-and-Postgres checks, typecheck and bounded cloud dry run PASS. [Report](song-generation-repair.md). Updated Linux worker build and both real jazz requests PASS; website not deployed.
- [ ] **HOSTED-006 — PARTIAL, jazz/Spanish resolution:** Approved $2/one-worker/four-request retest completed: both jazz requests pass 3/4 style windows; Spanish 1 is a confirmed style rejection, Spanish 2 was cancelled at bounded shutdown without a musical result. Full refunds, zero held credits, disabled workers and temporary-object cleanup PASS. New-image startup needed verified reconciliation; harness now prewarms. The earlier two reported Latin experiments were duplicate audio, corrected in the new report. Two genuinely distinct follow-up seeds also failed the unchanged screen and were not promoted. Final hourly billing remains pending on both provider APIs. Human vocal-genre calibration/listening remain NOT RUN and deferred. [Report and receipts](song-generation-repair.md).
- [x] **HOSTED-001 — PASS, implementation/local and provider integration:** Durable Music DNA / Improvise queue, verified R2 completion, account recovery, cancellation across lost responses/refresh, private/public playback and homepage feed. 71 site, 33 database, 21 Python tests, Chromium/WebKit, real R2 browser checks, typecheck, build/bundle PASS. Migration 0018 now PASS under HOSTED-007; website deployment NOT RUN. [Report](hosted-songs.md).
- [x] **HOSTED-002 — PASS, Stripe TEST and ledger:** Real hosted credit Checkout, decline, signed/duplicate webhooks, owner isolation and refund holds; six real cloud completions settled once and two failures refunded fully. Owner selected tax category `txcd_10000000`; configured locally and in deployment reference. Live credit purchases remain disabled. [Evidence](evidence/hosted-songs/stripe-test.json).
- [x] **HOSTED-003 — PASS, bounded load/cost evidence:** Approved $3/two-worker/20-minute trial finished; eight final requests, six successful, two failed, zero held credits, workers stopped and staging cleaned. Successful execution 45–70 seconds; burst queue delay 53–348 seconds. The final 06:00 provider bucket now reports $0.24520468 / 581.063 billed seconds including preparation; this is endpoint-hour cost, not a per-song bill. Broad production capacity remains unproven. [Latest billing receipt](evidence/song-generation-repair/trial-result.json).
- [ ] **HOSTED-004 — PARTIAL, quality:** Rock/Turkish/Russian DNA and funk/reggae/jazz Improvise completed technically. Original jazz/Spanish DNA failed; the published repair passes both cloud jazz requests. Spanish reliability remains unresolved after one style rejection and one bounded cancellation. Improvise edits preserve the rest of the song; listening/native-language acceptance NOT RUN. Hosted feedback ingestion now passes; no eligible live ratings exist to demonstrate learning. An eleven-sample calibration/listening packet is prepared; listening remains deferred. [Quality and release boundaries](hosted-songs.md).

- [x] **GENERATION-UI-001 — PASS, local:** Shared visual generation display for Music DNA and the existing Improvise web remix. Plain-language queue, preparation, creation, checking, saving, reconnection and terminal states; real queued status remains pending after refresh. Python phases and owner-only queued responses are connected. Chromium/WebKit at 1280/390/320, accessibility/reduced motion, real local remix, 70 site / 144 web / 12 Python tests, typecheck, build and bundle audit PASS. Hosted dispatch and deployment remain NOT RUN. [Verification](runpod-setup.md#generation-progress-display--2026-10-23).

- [x] **RUNPOD-001 — PASS, technical setup:** Published pinned worker, authenticated endpoint, real Music DNA and Improvise inference, signed R2 delivery/checksums and shutdown verified. Endpoint remains disabled. Cold starts 3–5 minutes; successful execution 46–48 seconds. Jazz style-check failure remains unresolved; listening, broader genres, final cost/load validation and website dispatch/billing are still open. [Report](runpod-setup.md).
- [x] **STORAGE-001 — PASS, implementation/local validation and real R2 examples:** Product/visibility object paths, backward-compatible library reads, Music DNA durable audio receipts before completion/charging, owner/public cloud playback and withdrawal. All nine curated songs uploaded to R2 and verified; Chromium/WebKit playback with the singer disabled, 66 unit tests and 31 database/library checks pass. [Report/evidence](product-music-storage.md). Production migrations 0013, 0015, 0016 and 0017 PASS: 17 matching ledger entries, schema verified, repeat apply no-op. [Production receipt](evidence/product-music-storage/migration-verification.json). Deployment and hosted generation remain NOT RUN.

- [x] **DNA-014 — PASS, local:** Simplified the Music DNA page itself with compact favorite rows, a visual song panel, genre tags, optional language, and examples before account/community collections. Preserved search, saved-list tools, feedback, playback and credit/privacy confirmation. Desktop/mobile Chromium/WebKit, accessibility, 62 tests and build/bundle pass. [Report/evidence](music-dna-visual.md). No deployment or new generation/quality claim.

- [x] **VISUAL-001 — PASS, local:** Homepage opens with five clear actions and switching product previews, including a real favorites-to-song example. Shared descriptions are 64% shorter; optional detail preserves features and availability. Simplified all five product entry pages and coming-soon discovery. Chromium/WebKit at 1280/390/320, existing generation/search regressions, 62 tests, build/bundle pass. [Report/evidence](visual-product-entry.md). Deployment and real visitor studies NOT RUN.

- [x] **DNA-013 — PASS, local:** Credit/public/private choices now open after Make my music, with explicit confirmation, safe cancellation and keyboard focus return. Homepage includes all nine examples plus a refreshed public DNA feed alongside the existing reviewed studio catalogue. Chromium/WebKit dialog/playback/privacy checks, 62 site tests, 13 catalogue tests and build/bundle pass. [Report](music-dna-homepage.md). Hosted release remains DNA-012.

- [x] **DNA-011 — PASS, local:** Nine permanent listening examples, Your songs / Community songs, owner-approved starting prices of 1 public / 2 private credits, explicit sharing permission, atomic reservations, idempotent settlement, failure refunds, owner-only private playback and public withdrawal. Real Postgres and Chromium/WebKit checks pass; paid/hosted generation remains closed. [Report and evidence](music-dna-sharing-credits.md).
- [ ] **DNA-012 — NOT RUN, release:** Deploy the authenticated hosted singer/job service, validate real provider costs and credit purchases, apply reviewed migrations and publish approved examples through the release process. Local credit rehearsal is not production billing. Broader musical acceptance remains DNA-007. [Boundaries](music-dna-sharing-credits.md).

- [x] **DNA-010 — PASS, local:** One song per click; weighted favorite-language selection, gentle country boost only among languages already in mixed lists, explicit-language override, country-only retention and graceful lookup failure. English-only lists stay English regardless of country. 20 Python/62 site tests, build/bundle audit and real mixed/English-only planner checks pass. Browser evidence and limits: [report](music-dna-expanded.md#one-song-weighted-language-and-approximate-country--2026-10-22). No new audio acceptance or deployment.
- [x] **DNA-009 — PASS, local implementation and technical evaluation:** 25 genre families, 50 language settings, musical traits/lyric repair, consented feedback/personalization and local research training pipeline. 61 site tests, 26 Python tests, build, 26 real plans, six multilingual renders and Chromium/WebKit checks pass. Actual feedback learning, broad listening and public release remain open under DNA-007. [Report/evidence](music-dna-expanded.md).
- [x] **DNA-008 — PASS, local matching and regression checks:** Immutable favorite snapshots, shared musical direction, separate current/earlier/example songs, bound audio-style reports and one bounded performance retry. 59 site tests, 18 Python tests, build, real website generation, Chromium/WebKit playback/download and recovery pass. Owner approved the corrected example; audio screening calibration, broader listening and hosted release stay open. [Report/evidence](music-dna-fit.md).
- [x] **DNA-006 — PASS, local technical workflow:** Favorites-only full vocal songs using the existing local singer and lyric planner; per-reference interpretation, developed lyrics, two-minute renders, private local job/recovery/cancellation and listening page. Two real songs, actual website generation, Chromium/WebKit and scoped tests pass. [Report/evidence](music-dna-songs.md).
- [ ] **DNA-007 — PARTIAL, musical product acceptance:** Owner rejected instrumental quality and the mismatch between displayed rock/metal DNA and earlier soft vocal examples. Owner approved the corrected flow/example on 2026-10-22. Broader favorite-list listening, multilingual vocal/lyric quality and demonstrated improvement from real consented feedback remain open. The expanded training queue currently has no eligible user ratings. Hosted model/job release remains NOT RUN; local implementation is not production promotion. [Corrected sample and remaining gates](music-dna-fit.md).

## Music DNA favorite-song workflow — 2026-10-22

- [x] **DNA-005 — PASS, local technical workflow:** Favorites-only input with automatic metadata-based composition settings; no manual musical questionnaire. Local/account metadata persistence, exact-name resolution, graceful unknowns and real WAV verification. [Evidence](music-dna-favorites.md#automatic-favorites-only-composition--2026-10-22). Genre inference is not acoustic analysis or listening acceptance.

- [x] **DNA-004 — PASS, local live-provider and browser verification:** Live iTunes artist/song suggestions beyond the practice catalogue; debounced lookups, cached results, input/output validation, timeout/rate limits, accessible loading/error fallback and privacy disclosure. [Evidence](music-dna-favorites.md#live-artist-and-song-search--2026-10-22). Deployment and scaled provider capacity are separate.

- [x] **DNA-003 — PASS, local:** Search-as-you-type dropdown replaces the blank text area, with ranked artist/track suggestions, typo/accent handling, keyboard selection, custom names and removal. Existing catalogue/saved favorites only; no global streaming search. [Evidence](music-dna-favorites.md#searchable-favorite-picker--2026-10-22).

- [x] **DNA-001 — PASS, implementation and scoped technical checks:** User-confirmed favorite-song aspects and importance now apply to real composer controls; cleared catalogue previews, add-to-favorites and external listening-search links; local/account persistence and native profile compatibility. [Implementation, tests and limits](music-dna-favorites.md).
- [ ] **DNA-002 — PARTIAL:** Musical acceptance and production generation remain open. Automatic external playlist imports/audio analysis are not implemented; provider and rights approval depend on the specific source and use. Current focus is Music DNA; Basic/Pro acceptance remains closed.

## Current product decision and remaining scope — 2026-10-22

- [x] **PRO-008 — PASS, owner product acceptance:** Owner says “okay lets consider this product finished and move on”. Basic / Live DJ and Pro v1 are complete for the accepted scope and tested setup. Existing release and Stripe test evidence stands; no new hardware result is inferred. PRO-006 and LIVE-DUAL-004 are deferred post-release qualification, not blockers to moving on. [Release and acceptance](pro-v1-release.md).

This is the current roadmap; older dated checkpoints below retain historical results and may describe work completed by later entries. Overall Jamloom specification status remains **PARTIAL**.

| Order | Product / workstream | Current state and remaining work |
|---|---|---|
| 1 | Music DNA | **PARTIAL.** Favorites-driven vocal songs, weighted languages, feedback, nine examples, owner/community collections and local public/private credit reservations are implemented. Broader musical acceptance and hosted paid generation remain open. [Current implementation](music-dna-sharing-credits.md) |
| 2 | AI Improvisation / musician | **PARTIAL.** Natural singers, 23 styles and variable same-song source edits exist locally; two A/B examples are accepted. Next: evaluate automatic phrase placement, meaningful sung responses and variety across recordings/styles, then fix observed failures. Broad quality, independent evaluation and production integration remain open. Research adapters have not demonstrated an audible benefit; expert action-training data remains missing. [Current arrangement evidence](arrangement-variety.md) |
| 3 | DJ Academy | **PASS, owner product acceptance (2026-10-23).** Owner: “I accept academy.” All 20 lessons / six stages, progression, recording and sandbox billing are implemented. Manual accessibility and physical checks remain unmeasured; commercial activation belongs to launch operations. [Release evidence](academy-release-checks.md) |
| 4 | iOS | **PARTIAL, deferred until other product work.** Local parity exists; finish actual-device and Apple purchase/distribution qualification. [Parity report](ios-product-parity.md) |
| 5 | Remaining launch operations | **NOT RUN / PARTIAL, last.** Production AI/model and provider delivery, finalized costs and recovery, remaining storage/lifecycle operations, community publication/moderation, other product sales and release acceptance. Basic/Pro release is already complete. [Full product scope](../apps/site/jamloom_full_product_implementation_spec_v1.md), [worker evidence](non-ios-finish.md) |

This status decision does not spend on compute, promote production AI or perform a general launch. Deferred listening stays deferred; technical preparation can continue locally.

## Pro v1 completion — 2026-10-22

- [x] **PRO-007 — PASS, Stripe test recheck:** Owner-requested fresh hosted Checkout run: $49 test payment, decline, signed/duplicate callbacks, license access, full $49 refund and cached-access revocation. No live funds or production configuration changes. [Evidence](evidence/pro-v1/stripe-retest-20261022.json).
- [x] **PRO-004 — PASS:** Approved $49 one-time Pro v1; verified checkout/refunds, signed Mac activation, web offline entitlement, sampler control replay and notarized 1.0.0 candidate. [Report](pro-v1-release.md).
- [x] **PRO-005 — PASS, technical release checks:** Public signed 1.0.0 installer/feed, actual 0.1.0 upgrade, hosted CI/deployment, production access/catalogue, installed-app Aurowall PCM, owner LG listening and a 3603-second isolated endurance rerun. Approved $49 one-time production sales enabled; stable release and deployment confirmed in the [release report](pro-v1-release.md).
- [ ] **PRO-006 — PARTIAL, deferred post-release qualification (not a v1 completion blocker):** No physical MIDI controller or separate headphone output available; cable-unplug recovery remains deferred. Native virtual MIDI passes. No real-money payment was made. Initial interrupted endurance attempt retained, cause unknown.

## Basic and Pro editions — 2026-10-22

- [x] **PRO-001 — PASS, local:** Existing companion stays Basic/free; shared web/Mac professional console, physical-style jogs/rotary controls/faders, eight sample pads/four banks, full existing Performance Studio, native Settings and isolated update integration. [Report](jamloom-pro.md).
- [x] **PRO-002 — PASS, local validation:** 142 unit checks, full Chromium/WebKit DJ regressions, five-width/accessibility checks, real desktop playback/recording/relaunch, site build/download boundaries and Basic Swift checks. Real Aurowall catalogue/storage playback passes through the local backend with muted output. [Evidence](evidence/jamloom-pro/).
- [x] **PRO-003 — PASS, superseded preview release:** The initial 0.1.0 packaging milestone is completed by Pro v1 above. Physical limits remain in PRO-006; [preview evidence](jamloom-pro.md) is historical.

## Companion distribution — 2026-10-22

- [x] **LIVE-RELEASE-001 — PASS:** App icon, native Settings, signed Sparkle updates with audio-session protection; native/browser/site checks. [Report](live-companion-release.md).
- [x] **LIVE-RELEASE-002 — PASS:** Apple notarization/stapling, published GitHub installer and signed feed, anonymous live website download, fresh-download Gatekeeper and actual in-app upgrade/relaunch verified. [Evidence](live-companion-release.md). The app is installed in Applications. Physical unplug remains deferred; other product launch gates remain closed.

# Jamloom development tracker

## Live DJ completion work — 2026-10-22

- [x] **LIVE-DUAL-001 — PASS, local:** Two independent native sources and paired web decks, rotating/draggable platters, bounded reverse/scratch/loops, expanded FX, channel mute, master/crossfader and Return to live. C++/sanitizers, native model/protocol/HTTP, Chromium/WebKit gesture/control/responsive/axe, build/typecheck/audit and local app launch pass. [Report](live-dual-decks.md).
- [x] **LIVE-DUAL-002 — PASS, tested setup and owner acceptance:** Real two-source routing to LG Ultra HD and four-second MacBook Air microphone sampling PASS in a 60-second controlled test. Version 0.3.0/protocol 2 and matching local website are ready. Owner accepted the louder CC0 music check as audible and clean; recovery checks pass. The real 60-minute two-source run also passes; release and owner product acceptance are now complete under LIVE-RELEASE-002 / PRO-008. [Historical test report](live-dj-finish.md).
- [x] **LIVE-DUAL-003 — PASS, implementation and scoped hardware:** Integrated consented four-second microphone sampler; explicit A/B trigger, stop/retrigger/clear through native FX/mute/limiter/output, no live monitoring, disk recording or upload; revoked/late permission and concurrent clear/reload tests pass. Actual MacBook Air microphone capture and Deck B playback/clear pass. [Evidence](live-dj-finish.md).
- [ ] **LIVE-DUAL-004 — PARTIAL, deferred post-release qualification (not a completion blocker):** Physical checks resumed with owner-authorized LG speakers, MacBook Air microphone and agent-selected generated sources. One-minute controls/sampling and 100-second CC0 music/recovery PASS; owner reports normal playback audible and clean. Independent restart, Panic, source exit, silent-source rejection and heartbeat-loss stop pass; actual capture-only wake assertions release on stop. Actual idle sleep stopped both routes without resuming capture; interrupted endurance is retained and the fresh 3,600.01-second run passed with zero reported timing faults and bounded memory. Physical cable unplug is explicitly deferred by the owner. Calibrated round-trip latency, rate-change qualification and broad accompaniment fit remain open. [Evidence](live-dj-finish.md).
- [x] **LIVE-DUAL-005 — PASS, distribution superseded by LIVE-RELEASE-002:** Public 0.4.0 replaces the earlier 0.3.0 candidate; notarization, fresh-download Gatekeeper and actual signed update/relaunch pass. [Release evidence](live-companion-release.md). Earlier hosted-pairing/physical qualification limits are not relabeled by distribution or owner acceptance.


## Live DJ deck and control repair — 2026-10-22

- [x] **LIVE-DECK-001 — PASS, local:** Native and paired-web deck layouts; direct native control application, visible bypass with effect-edit recovery, stale website status protection. Swift, per-effect generated PCM plus sanitizers, real native HTTP/Chromium/WebKit, responsive/axe, site build/typecheck/audit and packaged launch pass. [Report](live-deck.md).
- [x] **LIVE-DECK-002 — PASS, scoped owner feedback:** “now they are working” accepts the previous native/web control repair in the owner’s setup. This does not certify other routes or the new dual-deck implementation. Public distribution/deployment NOT RUN for these updates.

## Visual hero — 2026-10-22

- [x] **MKT-HERO-001 — PASS, local:** Shorten the homepage and coming-soon hero, lead with the real deck preview, and keep five-product discovery compact. Preserve the playable deck in its product section. Typecheck, five metadata/launch tests, Chromium/WebKit at four widths, keyboard navigation, muted playback and accessibility pass. [Report](hero-simplicity.md). Deployment NOT RUN.

## Academy CI migration expectations — 2026-10-22

- [x] **CI-MIGRATIONS-001 — PASS, local:** Reproduce `13 !== 12` and replace stale migration counts in admin, wallet and account tests with exact sorted SQL filenames. All 184 relevant tests, studio preparation and typecheck pass on Node 22/PostgreSQL 16. Migration idempotence, rollback/checksum protection and the duration upgrade regression remain covered. [Commands and results](PROGRESS_ARCHIVE.md#academy-ci-migration-expectations--2026-10-22). GitHub Actions rerun NOT RUN; no push or deployment.

## Full product landing page — 2026-10-22

- [x] **MKT-PRODUCTS-001 — PASS, local:** Give DJ Academy, controller-free DJ Studio, AI Improvisation, Music DNA and Live DJ their own sections on the main and coming-soon pages. Add actual product screenshots to every section and keep the main-page DJ deck playable. Align navigation, metadata/social image, availability and Live DJ capture limits. Typecheck, five launch/metadata tests, Chromium/WebKit at 1440/820/390/320 px, section navigation, linked routes, image decoding, muted deck playback and accessibility pass. Coming-soon browser rendering uses the actual response HTML; gate behavior is covered by unit checks. Deployment NOT RUN. [Homepage](../apps/site/app/page.tsx), [shared descriptions](../apps/site/lib/home-products.ts).

## Headphones panel layout — 2026-10-22

- [x] **STUDIO-CSS-001 — PASS, local:** Group output selectors, test actions, routing confirmation, deck previews and level controls using existing studio styles. Fix long device-name overflow in WebKit. Chromium/WebKit checks pass at 1440/820/390/320 px, plus fullscreen, keyboard disclosure, refresh/test/disconnect feedback and zero scoped accessibility violations. Existing control IDs preserved; audited studio/offline bundle rebuilt. Physical routing and deployment NOT RUN. Sources: [markup](../apps/web/dj.html), [styles](../apps/web/dj.css).

## Same-song call edits — 2026-10-22

- [x] **CALL-001 — PASS, local implementation/evidence:** Two original-song candidates, intact short source crop, fixed singer timing, exact PCM outside 1.96 / 2.4-second changes, common-gain comparisons and passage-jump players. Nineteen scoped tests and Chromium/WebKit checks pass. Two regenerated repair trials failed the overlap check and are excluded. [Report](local-call-edit.md).
- [x] **CALL-002 — PASS, scoped owner listening:** Owner says both A/B examples are acceptable. [Exact feedback and audio hashes](evidence/local-call-edit/owner-listening.json). This accepts these two examples, not broad automatic quality.
- [x] **CALL-003 — PASS, local implementation:** Automatic A/B choices, varied pause-bounded source excerpts and entrances, bounded private recent-history penalties, no forced alternation, preserved original music outside the edit and honest no-fit fallback. [Report and checks](arrangement-variety.md).
- [ ] **CALL-004 — PARTIAL:** Musical acceptance across automatically selected phrases, songs and styles, including estimated vocal-subtraction artifacts and semantic fit. The earlier source-led candidate remains FAIL; production model/quality gates stay open.

## Source-led conversation study — 2026-10-22

- [x] **SOURCE-001 — PASS, local prototype:** One new reggae performance starts from an actual user-audio guide, generates backing and singer locally, and schedules separate original-voice calls and estimated complete singer replies. Source PCM and zero scheduled overlap checks pass. First missing-answer pass is retained as FAIL; the second candidate was subsequently rejected by the owner for poor musical quality. Earlier comparisons are restored on the private listening page. [Report and evidence](source-led-response.md).
- [ ] **SOURCE-002 — FAIL, owner listening:** “this new way musical is bad.” The source-led candidate is rejected as a musical improvement. [Exact feedback](evidence/source-led-response/owner-listening.json). Complete lyric fidelity, reliable automatic phrase choice and broader styles remain unproven. This study does not change the 23-style studio default or close TRAIN-007.

## Musician training request — 2026-10-21

- [x] **MEANING-001 — PASS, local implementation:** Owner makes the original audio optional; meaning may inspire a song with no sample. Accept short/long/quiet recordings within explicit local resource limits, understand speech locally when no idea is supplied, preserve originals and completed songs, and omit audio creatively. Acoustic listening example is now sample-free. [Report and evidence](meaning-singer.md). Musical acceptance and transcription accuracy remain open.

- [x] **STUDIO-INPUT-001 — PASS, local input repair:** Fixed the 5.001-second decode versus 5.000-second validation mismatch. Both retained failed recordings now pass after trimming edge quiet; originals preserved. Precise input errors and stage-specific generation failures replace the misleading catch-all. [Report and evidence](studio-input-fix.md).

- [ ] **TRAIN-007 — PARTIAL:** Owner likes the generated singers but reports the repeated sample arrangement makes the music worse (**FAIL**, owner listening). Replaced it with one whole phrase or pause-bounded excerpt in a detected vocal gap, preserving the original song; explicit unchanged fallback if nothing fits. Nine tests, six actual comparisons and browser checks are recorded in the [replacement report](gentle-singer.md). New-arrangement acceptance, formal quality, generalization and production promotion remain open.

- [x] **SAMPLE-001 — PASS, local implementation:** Conservative sample placement, byte-exact music preservation and truthful no-placement status. Same-song comparison: three whole phrases, one shorter excerpt and two unchanged fallbacks. [Report and evidence](gentle-singer.md); musical acceptance NOT RUN.

- [x] **STYLE-001 — PASS, local catalogue (2026-10-22):** Added EDM, DJ, Lo-fi, Jazz, Blues, Rap, Chill, Indie, Techno, Synthwave and Country: 23 styles and 46 voice/style combinations. Genre prompts and sample rhythms are wired through the existing studio; rap requests rhythmic verses and a sung hook. [Report and checks](singer-styles.md). New-style audio/listening NOT RUN.

- [x] **TRAIN-006 — PASS, local voice audition:** Three new mixes using the authorized owner voice and existing epoch-10 hip-hop/funk/bass-b audio; Group 1 excluded. Six voice/music comparisons at −22 LUFS, clean-source/stem checks, deterministic rerender, eight regression tests and both-browser playback/seek PASS. Musical acceptance remains open. [Report](voice-led-review.md).

- [ ] **TRAIN-005 — PARTIAL, owner listening:** Group 1 rejected as weird; groups 2–4 fine, but no clear difference between versions. Audible training benefit NOT DEMONSTRATED; no winner selected. Owner requests human voice in musical performances; current benchmark forced instrumentals. [Feedback](evidence/musician-training/owner-listening.json). Formal quality and production promotion remain open.

- [x] **TRAIN-001 — PASS, preparation:** Audit actual model/data paths; prepare 48 contextual exercises for rhythm, harmony, composition, improvisation, DJ transitions, deck performance, expression and evaluation. Rehash the 16 retained Blood Club clips and both adapters. [Curriculum and evidence](musician-training-curriculum.md).
- [ ] **TRAIN-002 — NOT RUN:** Admit reviewed, training-authorized expert state/action/audio demonstrations and train/evaluate a candidate on independent sessions. Known R1 export has six automated evaluation-only rows; no eligible expert corpus identified. Four additional audio references are now authorized, but have no verified action labels. The separate audio-style trial below does not close this action-learning gate; listening stays deferred.
- [x] **TRAIN-003 — PASS, local preparation:** Owner authorized f/down/question/pipe for training. Prepared 13 headroom-safe candidates (390 seconds), review sheet and exact hash-bound archive; preserved four originals. 14 tests, real WAV checks and 62 cross-file waveform comparisons pass. [Report and bounded GPU proposal](musician-training-preparation.md). Content readiness PARTIAL; the subsequently approved execution is recorded in TRAIN-004.
- [x] **TRAIN-004 — PASS, research execution:** Owner-approved GPU trial completed: thirteen excerpts screened, six provisional clips across four files, 60 optimizer steps, two verified ACE-Step adapters and thirteen retrieved WAVs. All 48 artifact hashes match; 19 regression tests and local signal/diagnostic checks pass. Rental and temporary keys deleted; zero active instances, observed debit $0.0945214 (billing settlement PARTIAL). Listening, general musician improvement and production promotion NOT RUN. [Run report and evidence](musician-training-run.md).

- [x] **MKT-DJ-001 — PASS, local (2026-10-21):** “Become a DJ” / “Learn to DJ” positioning across the homepage, Academy, studio, guides, coming-soon copy and SEO/social metadata. Added a beginner DJ guide and lesson/practice links. Chromium/WebKit responsive, accessibility, metadata and navigation checks, typecheck and five launch/metadata tests PASS. [Report](dj-learning-marketing.md). Not deployed; rankings NOT RUN.

- [x] **UI-001 — PASS, local (2026-10-21):** Simpler Performance studio with task navigation, three-step voice response, keys/pads first, grouped advanced tools and realistic vinyl platters shared with the homepage. All 178 controls retained; Chromium/WebKit usability, playback, Academy, fullscreen and accessibility checks PASS. 137 unit tests, typecheck and audited offline preparation PASS. [Report and screenshots](studio-simplicity.md). Human usability/listening/physical acceptance NOT RUN; no deployment.

- [x] **FAV-001 — PASS, local (2026-10-21):** Existing lime waveform mark exported as SVG and 16/32/48-pixel ICO, linked from the site layout and coming-soon page. Typecheck, five existing metadata/launch tests and [HTTP/format checks](evidence/favicon/local-http.json) PASS. No deployment.

## Remaining specification work — 2026-10-21

Owner requests all available specification work. Local iOS implementation and checks now follow
the completed non-iOS technical batches; launch operations remain last. Listening and physical checks are explicitly deferred by the
owner; keep automation muted.
No new paid compute, live charges or publication is implied.

| ID | Workstream | Status | Next evidence |
|---|---|---|---|
| FIN-001 | Source-responsive composition recovery | PARTIAL | Five isolated matched pairs, stems and exact replay PASS; human preference NOT RUN; earlier quality FAIL retained |
| FIN-002 | Music DNA original audio | PARTIAL | Local shared-engine synthesis, 30–180 seconds, A/B variations, cancellation, exports and native/WASM identity PASS; cleared-catalogue identity/rating/inference and opt-in output preference adaptation PASS; musical acceptance remains |
| FIN-003 | Quoted generation and worker completion | PARTIAL | Exact signed quote, local worker, private results, restart recovery, actual Stripe fee contract and refund-ledger tests PASS; remote-store output staging/recovery, cancellation, cleanup retry and charge-evidence collector PASS locally; actual provider bills/execution NOT RUN |
| FIN-004 | DJ/live control and transport completion | PARTIAL | Imported beat controls, slip rolls, bounded curves and opt-in paused A/B recovery PASS; scratch/key-lock, advanced FX, full A/B/C scenes and a sample-timed note sequencer implemented; continual phrase capture/response cycles implemented; physical cue/deadlines remain unqualified |
| FIN-005 | Native Live Source integration | PARTIAL | Secure-origin fixture: Chromium pairing PASS; WebKit blocks loopback and falls back. Actual hosted capture/routing remains deferred |
| FIN-006 | Academy acceptance | PASS, owner product acceptance | Owner accepts Academy on 2026-10-23; this supplies no new measured mini-set, accessibility or physical output results |
| FIN-007 | iOS, then launch operations | PARTIAL | Native shared-engine Music DNA, wider improvisation, catalogue, account/balance/profile sync and purchase recovery implemented. Local verification below; physical and real Apple/provider qualification remain. Launch last |

[Latest iOS product parity and remaining gates](ios-product-parity.md).
[Previous action replay implementation](mix-action-replay.md).
[Previous capture/data follow-through](r1-capture-completion.md).
[Duration and continual-phrase implementation](duration-and-live-phrases.md).
Previous DJ/recovery checkpoint: `6faebff`, [report](non-ios-finish.md).
Prior [completion checkpoint](non-ios-completion.md) is preserved.

- [x] **FIN-008 — PASS, local:** Sixteenth-note sequencer with validated notes, sample-clock scheduling, panic/blur stop and paused scene recall.
- [x] **FIN-009 — PASS, local implementation:** Opt-in 1–15 second source / 15–60 second output contract, versioned score replay, private-storage migration and continual phrase capture with bar-aligned responses. Physical/quality qualification remains under L01/L03 and M1; see the current report.
- [x] **FIN-010 — PASS, local (`8f3027f`):** WAV-linked deck history, optional aligned float stems, saved-plan/source identity and bounded cross-split near-duplicate rejection. Existing source inventories remain readable. [Capture report](r1-capture-completion.md).
- [x] **FIN-011 — PASS, local (`144e45c`):** Source/action mix reconstruction through the shared deck DSP, instrument WASM and mixer; clocked instrument takes including sequencer commands; original-hash-verified WAV/MP3/FLAC inputs; private assembler/renderer and replay receipts. Historical decoder/DSP state cannot be reconstructed exactly. [Replay report](mix-action-replay.md).
- [x] **FIN-012 — PASS, local implementation and checks:** Private iOS A/B composition, wider source/output durations, catalogue preferences, actual native account/profile/ledger sync, local StoreKit acknowledgment recovery and signed sandbox refund callback. Core/sanitizer, exact simulator/WASM WAV identity, iPhone/iPad scoped UI and unsigned Release audit PASS. Real Apple/provider/device acceptance remains under FIN-007; [report and evidence](ios-product-parity.md).
No push or deployment in this increment. Human checks remain deferred; the specification is not marked complete.

## Live Audio DJ — 2026-10-21

Owner authorized live-audio implementation. Deployment must happen through GitHub pushes, never direct CLI deployment. Human checks remain deferred; automation must stay muted.

| Task | Status | Evidence / next action |
|---|---|---|
| Native Mac selected-process capture, output routing and panic | PARTIAL | Implemented and packaged; Mac launch/loopback binding PASS. OS permission, actual capture, source restoration and physical routing NOT RUN |
| Native EQ/filter/echo/roll, pulse confidence and optional percussion | PASS, technical | Portable fixed-buffer DSP, reused procedural voices; PCM and ASan/UBSan bounds/filter/bypass/pulse tests PASS. Listening and hardware deadlines NOT RUN |
| Paired browser controls and existing tab fallback | PASS, local | Real native HTTP + synthetic status fixture in Chromium/WebKit; origin/token/expiry, controls/panic, lost-connection handoff, responsive/axe PASS. HTTPS owner-site pairing NOT RUN |
| Build, browser/native validation, docs and GitHub delivery | PASS | Build/typecheck/35 site tests/bundle audit, 5 Swift tests and two browser suites PASS; full CI `39680630588` PASS; runtime `94e7084` READY via GitHub push to main. [Report](live-source-companion.md) |


## Hardware deck design and music curation — 2026-10-21

| Task | Status | Evidence / next action |
|---|---|---|
| Original hardware-inspired homepage and full/Academy decks | PASS | Graphite chassis, machined platters, recessed displays; shared controls and responsive layouts preserved |
| Hover/focus frame feedback, keyboard/touch and reduced motion | PASS | Chromium/WebKit real play, cue, jog, faders, fullscreen, simulated touch and reduced motion; all output muted |
| Remove religious and unrelated Aurowall categories from Jamloom | PASS | 72 music tracks retained; 22 categories excluded, old direct URLs return 404; bucket untouched |
| Browser verification and deployment | PASS | Local production build, 35 site/102 web tests, responsive/axe PASS; runtime `c308eea` deployed READY, hosted exact assets/gates and full CI `39676250203` PASS. [Report](deck-hardware-and-curation.md) |

## Inline payments and Aurowall music — 2026-10-21

Owner requests payment entirely inside Jamloom and authorizes playing owned Aurowall R2 music with a partnership link. Preserve the existing sales/quality holds and private user recordings.

| ID | Task | Status | Evidence / next action |
|---|---|---|---|
| PAY-UI-001 | Embedded web checkout and inline verified confirmation | PASS | Actual Stripe test purchase/decline/refund/repurchase/disputes; no navigation, same-session reopen, signed owner-scoped receipt |
| AURO-001 | Read-only Aurowall R2 music catalogue and playback | PASS | 72 curated tracks (original integration: 94); real range/seek/playback in Chromium/WebKit, no bucket writes or exposed secrets |
| AURO-002 | Homepage/player and DJ selection, partnership link | PASS | Responsive/axe, explicit Play, partner links including coming-soon; online rights separate from CC0; existing 20-minute DJ limit shown |
| AURO-003 | Verification, deployment and documentation | PASS | `a06151f` deployed READY; full CI 39673854024, hosted public gates and permanent embedded test purchase/refund PASS. Human/live-charge checks deferred; signed-in hosted music not rerun. [Report](inline-payments-aurowall.md) |

## Next.js loading and recovery — 2026-10-21

| ID | Task | Status | Evidence / remaining action |
|---|---|---|---|
| NEXT-001 | Route and client-data skeletons | PASS | Shared loading.tsx states; actual homepage/Academy delayed fetches; reduced motion |
| NEXT-002 | Custom 404, server error and global-error recovery | PASS | Actual site 404s; copied-component production fault fixture and client/server/global retry |
| NEXT-003 | Safe cache boundaries, robots and sitemap | PASS | Static/dynamic manifest, request-only admin memoization, owner/member isolation and launch-mode metadata |
| NEXT-004 | Build and browser validation | PASS | 31 unit tests, build/typecheck/bundle audit, Chromium/WebKit, responsive/axe and launch regression |
| NEXT-005 | Hosted deployment/CDN and physical accessibility | PARTIAL | Production deployment READY; manual screen reader and broad physical device checks remain. [Release checks](academy-release-checks.md) |

[Implementation, commands and limits](nextjs-foundations.md).

## Public coming soon — 2026-10-21

| ID | Task | Status | Evidence / remaining action |
|---|---|---|---|
| LAUNCH-001 | Coming-soon page enabled by default | PASS | Responsive branded page, real contact/support links, one existing VisitorPing script |
| LAUNCH-002 | Verified admin bypass, public routes/signup closed | PASS | Real Better Auth sessions; ordinary, unverified, suspended and forged-cookie users denied; admin deck playback works |
| LAUNCH-003 | Cache isolation, recovery routes and launch rollback | PASS | Private/no-store admin responses; support/login allowed; regular homepage regression passes with flag false |
| LAUNCH-004 | Build, checks and rendered UI | PASS | 30 unit tests, production build/typecheck/bundle audit; Chromium/WebKit, 1440/390/320 and axe |
| LAUNCH-005 | Public deployment | PASS | Production `c74ad49` deployed; coming-soon remains enabled, earlier first-lesson preview accepted; all migrations verified. [Release checks](academy-release-checks.md) |

[Implementation and activation](coming-soon.md).


## Visual homepage and sharing — 2026-10-21

Evidence: [implementation and boundaries](visual-home-and-sharing.md).

| ID | Task | Status | Evidence / remaining action |
|---|---|---|---|
| HOME-001 | Visual homepage with working mini DJ decks | PASS | Existing mixer, real CC0 track playback/crossfade/cue/master/waveform; no autoplay |
| HOME-002 | Automatically refreshed community music | PASS | Newest eight approved tracks, real player, truthful empty state, withdrawal refresh |
| HOME-003 | New public default / private option and direct local-mix saving | PASS | Separate sharing consent, verified IndexedDB handoff, actual WASM render and API save in both browsers; legacy saves remain private |
| HOME-004 | Private creation premium of 25%, rounded up | PARTIAL | Real local ledger reservation/capture/release passes; live generation remains closed, local previews/save free |
| HOME-005 | Tests, build, mobile layout and accessibility | PASS | 88 site/DB + 80 web tests; Chromium/WebKit at 1440/390/320; production build and bundle audit |
| HOME-006 | Hosted migration/deployment and real community catalogue | PARTIAL | Migrations 0011/0012 and production deployment PASS; review permissioned community submissions remains open; no real songs published by this work |
| HOME-007 | Paid generation musical quality | FAIL | Existing owner rejection unchanged; no release override |


## Owner administration — 2026-10-21

Evidence: [implementation report](admin-implementation.md), [owner setup](evidence/admin/owner-account.json).

| ID | Task | Status | Evidence / remaining action |
|---|---|---|---|
| ADM-001 | Create owner account and require verified email | PASS | Public signup/reset accepted, owner confirmed email arrival; database confirms verified |
| ADM-002 | Server-authorized dashboard and user suspension | PASS | Real Better Auth + DB + Chromium/WebKit; sessions revoked, self-lockout prevented |
| ADM-003 | Credit exemption with compute cost controls | PASS | Verified owner only, no debit, caps/costs/shutdown holds retained |
| ADM-004 | Maintenance and public announcements | PASS | HTTP recovery/gating, escaped site/raw-studio banner, audit and stale-save rejection |
| ADM-005 | Contact/support inbox, branded replies and signup notifications | PASS | Actual local form/DB/outbox flow, retries/leases and mobile templates |
| ADM-006 | Test/live billing mode, isolated entitlements | PASS | Separate keys and signed fixtures; selection cannot release paid products |
| ADM-007 | Tests, build, responsive UI and accessibility | PASS | 83 site/DB + 80 web tests; production build, bundle audit, Chromium/WebKit and axe |
| ADM-008 | Hosted migration, deployment, notification delivery and scheduler | PARTIAL | Reviewed 0011 applied, deployment and authenticated five-minute retry cadence PASS; actual new notification mailbox delivery NOT RUN |
| ADM-009 | Actual payment-provider and commercial release gates | NOT RUN | No live charges; Academy release held, existing musical-quality FAIL retained |


## Academy continuation — 2026-10-21

The verified owner preview is deployed at `c74ad49` behind coming-soon; full
hosted CI passes. Owner access preserves prerequisites and creates no payment
receipt. Chromium/WebKit access, account isolation, axe and delayed-network checks
pass. Assessment sampling now begins after server attempt creation.

Permanent Aurowall test/live keys, separate catalogs and enabled webhooks are
configured. Actual hosted test purchase/refund passes with access withdrawn and
no generation-credit change. A real live non-payment event reached production;
no live charge was created. Live tax settings are active; zero active registrations
were reported, leaving merchant obligations and real payment acceptance open.
The existing notification retry endpoint runs every five minutes; authentication
and scheduled invocation pass. The empty outbox does not prove mailbox delivery.

Silent recording endurance is now **PASS for all ten local browser cases**:
Chromium and WebKit each completed 2-minute, two 5-minute, 30-minute and 60-minute
recordings, downloads, assessments and account saves. Both hour recordings stop
automatically. All ten hashes match their receipts; decoded durations agree within 0.5 seconds,
with zero unresolved timestamp gaps, no clipping and no sustained silence. The
longest quiet interval is under 4.57 ms. Full-duration final receipts report zero clock stalls;
the short Chromium cue/restart regression separately exercises three classified
stalls. All 101 web tests and full hosted CI pass at `c74ad49`.

Earlier Chromium failures remain preserved. Direct diagnostics established a
single stale worklet timestamp followed by exact catch-up; the corrected detector
separates this bounded pattern from real or unresolved gaps, which still fail.
No encoded audio is repaired. Provenance identifies each capture's server/static
revision; these are local production-build checks, not physical listening or an
exact deployed full-stack endurance test. The same runtime commit is deployed
READY, with fresh coming-soon, closed-checkout and private/no-store HTTP checks.

Human checks are explicitly deferred by the owner. The earlier first-lesson
acceptance remains qualitative; mini-set, musical judgment, manual accessibility,
physical output/cue and venue checks are not passed. Sales remain closed.
[Current release evidence](academy-release-checks.md).

## Academy completion work — 2026-10-21

Owner instruction: finish Academy and update this tracker at every increment.

Owner authorized the remaining Academy implementation, automated release work,
and Aurowall test/live configuration. The original audible 30/60-minute runs were
stopped after the owner reported nonstop music. Completed reruns were silent. Owner
replaced the recruited cohort with one-owner testing, then deferred human checks.
Production migrations, backup restore, hosted CI, deployment and permanent
provider checks now pass; commercial activation remains closed. Earlier release
receipts remain preserved in [the current report](academy-release-checks.md).

| ID | Increment | Status | Evidence / next check |
|---|---|---|---|
| ACA-019 | Shared-clock course transport, continuous pitch, beat loops/jumps | PASS | Four transport tests; 96 web tests; Chromium/WebKit course controls, account sync and offline playback. Native imports retain their decoder; course pitch changes key. [Report](academy-completion.md) |
| ACA-020 | Bounded 60-minute private set recording and continuity measurements | PASS, technical | Both browsers completed 2/5/5/30/60-minute captures, download/account save, automatic hour cap and PCM/hash checks. All ten final receipts have zero gaps and clock stalls; short recovery regression exercises three classified stalls. 60-minute/96-MiB guards, delete/revoke/retry and original 30-second WAV recording preserved. Physical output NOT RUN. [Results](evidence/academy-endurance-silent/browser.json), [PCM](evidence/academy-endurance-silent/decoded-audio.json) |
| ACA-021 | All six curriculum stages, measurable assessments and beginner mini-set | PASS | Local implementation: 20 runnable lessons, complete prerequisite graph, 2/5/30-minute rubrics and explicit knowledge checks. 96 web + 12 Academy/DB tests and broad/focused browser runs PASS. Human outcomes and full-duration long assessments remain separate gates. [Report](academy-completion.md) |
| ACA-023 | Correct teaching-audio trim timestamps | PASS | Both historical 64-second excerpts contained 32 seconds of silence. Versioned v2 exports reset timestamps before fades; full-duration silence/peak checks pass. Original MP3s and v1 manifest retained. [Evidence](evidence/academy-completion/audio.json) |
| ACA-022 | End-to-end progression, accessibility, offline and regression evidence | PARTIAL | Broad/final Chromium/WebKit, PCM/privacy/lifecycle/offline, responsive/axe, all ten 2/5/5/30/60-minute recording cases and actual Stripe provider checks PASS. First lesson accepted. Owner mini-set, manual accessibility and physical venue checks remain deferred. [Release evidence](academy-release-checks.md) |

## DJ Academy — 2026-10-21

Owner addendum: [DJ Academy](../apps/site/scripts/jamloom_dj_academy_addendum_v1.md).
Separate $79.99 one-time pass; generation credits and quality hold remain unchanged.

| ID | Task | Owner | Dependency | Status | Proof |
|---|---|---|---|---|---|
| ACA-001 | Preserve checkpoint and run existing baseline | Agent | efa13be / 35c0df0 | PASS | Baseline logs; master and prior evidence preserved |
| ACA-002 | Actual deck command/audio telemetry bridge | Agent | Existing browser mixer | PASS | Original handlers, measured signals, real keyboard browser checks |
| ACA-003 | Cleared practice music and measured fixtures | Agent + listeners | Redistribution rights / listening | PARTIAL | Two CC0 64-second tracks with hashes; independent tempo candidates measured but ambiguous. Enjoyment/phrase/key review deferred |
| ACA-004 | Verified first crossfade, coaching and unlimited Free Jam | Agent + novice testers | ACA-002/003 | PARTIAL | Automated fade and voluntary Continue pass; owner qualitatively accepts deployed lesson as good enough. Measured unaided completion not supplied |
| ACA-005 | Versioned curriculum, rubrics and assessments | Agent | First lesson evidence | PARTIAL | 20 runnable lessons, six-stage prerequisite graph and end assessments implemented; browser checks PASS; human rubric calibration remains open (ACA-021/022) |
| ACA-006 | Owner-scoped progress, prerequisites, export/delete | Agent | Local database tests | PASS | Real local Better Auth/PG, order/replay/ownership/rate bounds and deletion checks |
| ACA-007 | Separate Stripe pass, replay/refund/repurchase handling | Agent + owner | Sandbox product configuration | PARTIAL | Actual Stripe test purchase/refund through permanent deployed webhooks PASS; separate live catalog, keys and signed endpoint configured. Other provider scenarios PASS locally; real charges NOT RUN, sales closed |
| ACA-008 | Fifth feature, routes, dashboard and checkout | Agent | Existing site | PASS | Production build and Chromium/WebKit route checks; four prior features preserved |
| ACA-009 | Audio/browser/accessibility/regression checks | Agent | Runnable lesson | PARTIAL | Current 101 web tests and hosted Academy/admin/site checks pass; build and original recorder browser regressions pass. Broad/final course, responsive/axe and offline checks PASS; manual accessibility and physical reliability remain NOT RUN |
| ACA-010 | Owner-only first lesson and mini-set acceptance (revised scope) | Owner | Working course | PARTIAL | Owner accepts deployed first lesson: “yes it is good enough for now”; Dia / MacBook Air / external speaker. Mini-set and measured observations NOT RUN, explicitly deferred by owner. No independent novice or population claim. |
| ACA-011 | Handbook, economics, migration and release checklist | Agent + owner | Evidence | PARTIAL | Handbook and reserve model delivered; production migration/backup restore and owner-preview deployment PASS; actual merchant economics and commercial activation remain open |
| ACA-012 | Diagnose recorder clock discontinuity and physical audio reliability | Agent + owner | Actual captures | PARTIAL | Connected-block startup and bounded stale-timestamp recovery covered by unit/browser tests; all ten final duration cases and decoded PCM PASS. Earlier failures preserved. Physical reliability NOT RUN. [Diagnosis](academy-clock-continuity.md) |
| ACA-013 | Shared-frame transport, beat loops/jumps, long recording | Agent | Existing deck engine | PARTIAL | ACA-019/020 implementation, controls and both-browser 2/5/5/30/60-minute recording/PCM/account-save checks PASS; physical endurance NOT RUN |
| ACA-014 | Remaining curriculum and beginner mini-set | Agent + learners | ACA-003/013 | PARTIAL | All six stages implemented; both-browser mini-sets and full-duration recording assessments PASS. Owner mini-set explicitly deferred; no human learning claim |
| ACA-015 | Hosted CI, payment sandbox, deployment and release | Agent + owner | Course / provider / human gates | PARTIAL | Full hosted CI, Neon migration/backup restore and production owner-preview deployment PASS. Actual deployed Stripe test purchase/refund and permanent test/live configuration PASS; real charges and commercial activation remain open. [Report](academy-release-checks.md) |
| ACA-016 | Hardware-style deck presentation with real controls | Agent + owner | Existing console | PARTIAL | [Presentation](deck-presentation.md): browser/build checks pass; owner visual and physical touch review NOT RUN |
| ACA-017 | Adaptive fullscreen studio and performance C layout | Agent + owner | Shared actual decks | PARTIAL | [Fullscreen report](studio-fullscreen.md): native browser/layout/audio checks pass; physical monitor/device review NOT RUN |

| ACA-018 | Downloaded CC0 public practice library on actual decks | Agent + listeners | Explicit redistribution rights | PARTIAL | [Ten full-length tracks](practice-library-ten.md), credits/hashes, 80 tests, browser/offline/fullscreen checks PASS; enjoyment and physical venue review NOT RUN |

Detailed gates, source map, audio and reproduction: [Academy implementation](ACADEMY_IMPLEMENTATION.md).
Owner feedback: initial preparation FAIL; revised preparation/start PASS; deployed first lesson qualitatively accepted 2026-10-21. Numeric scores, unaided completion and mini-set outcome not supplied.



## Full product implementation — 2026-10-20

Authoritative scope: [full product specification](../apps/site/jamloom_full_product_implementation_spec_v1.md).
Earlier pause/review statements below are historical. Owner now authorizes all feasible
local product work; paid expenditure and irreversible production actions remain prohibited.
Evidence and exact handoff: [STATUS](STATUS.md), [owner handbook](OWNER_HANDBOOK.md).
Every row expands an epic into the next acceptance task; historical completed work remains below.

| Epic / milestone / task | Acceptance criteria | Owner | Status | Evidence / dependency | Commit |
|---|---|---|---|---|---|
| Foundation / audit / baseline | Existing source preserved; reproducible current checks | Agent | PASS | Fresh C++ 15/15; original web 73/73; current site/DB 64/64; [report](full-product-implementation.md) | Full-product checkpoint |
| Product / routes / four experiences | SSR home and distinct routes, truthful controls and CTAs | Agent | PARTIAL | 17 routes × Chromium/WebKit × 3 widths pass; native capture/taste audio/full cloud flows unfinished | Full-product checkpoint |
| Audio / baseline / ten inputs | Authorized sources, frozen plans/events, stems and master levels | Agent | PASS | [66 WAVs and measurements](evidence/full-product/audio-baseline.json) | Full-product checkpoint |
| Audio / quality / rescue | 20 utterances/10 listeners; ≥70% preference, ≥80% usable, ≥85% recognizable | Agent + listeners | FAIL | Q0 owner rejection remains; Night Current mildly accepted standalone, not formal proof | 3f1cb0c, b252c65 |
| Audio / variety / composition | Source-dependent new ideas across seeds and sources, listening acceptance | Agent + listeners | PARTIAL | [Audit](evidence/full-product/audio-variety.json) finds repeated bass/drum structures despite distinct overall hashes | Full-product checkpoint |
| Commerce / accounting / wallet | Atomic lot reservations, replay/race protection, costs and refund safety | Agent | PARTIAL | Local conservation/receipt/refund-order/cancellation tests pass; actual proceeds and entitlement reversal unfinished | Full-product checkpoint |
| Commerce / web / Stripe | Signed fulfillment and real sandbox purchase/refund reconciliation | Agent + owner | PARTIAL | SDK + HTTP signature/replay tests pass; live checkout closed; sandbox credentials missing | Full-product checkpoint |
| Commerce / mobile / StoreKit | Verified consumables, durable server ack, account sync/notifications | Agent + owner | PARTIAL | Official Apple SDK verifier and gated native client compile; real transactions NOT RUN | Full-product checkpoint |
| Compute / jobs / bounded worker | Durable lease, immutable job, cap, cancel, private outputs and settlement | Agent | PARTIAL | [Real local DSP/storage/ledger slice](evidence/full-product/generation-render.json); Vast shutdown/watchdog mocked tests pass; actual creation/invoice/R2 recovery unfinished | Full-product checkpoint |
| Compute / watchdog / provider shutdown | Bound rental/account identity, complete inventory, stop/cost evidence, retry safety | Agent | PARTIAL | [Watchdog](generation-watchdog.md); mocked failure/restart tests pass, provider execution and deployment NOT RUN | Watchdog follow-up |
| DJ / desktop / controls | Actual audio controls; physical 60-minute set | Agent + owner | PARTIAL | Chromium/WebKit PCM/control/offline regression pass; physical endurance/cue routing open | Full-product checkpoint |
| Live / browser / capture | Explicit capture, real local FX, panic and isolation | Agent + owner | PARTIAL | Chromium PCM filter/bypass/stop pass; WebKit no-track fallback passes; actual permissions/isolation NOT RUN | Full-product checkpoint |
| Live / companion / macOS | Paired native loopback, output exclusion, measured transport | Agent + owner | PARTIAL | Native Core Audio tap/output/effects and authenticated web controls implemented; build/launch/PCM/HTTP/browser PASS. Actual capture, physical latency/restoration/endurance NOT RUN. [Report](live-source-companion.md) | Live Source checkpoint |
| Taste / web / explicit profile | Local/private account CRUD, transparent preferences, tenant/CAS safety | Agent | PASS | Three-user HTTP/auth tests, race/size/origin/deletion validation; no trained taste claim | Full-product checkpoint |
| Taste / composition / generation | Original enjoyable audio from preferences and lawful data | Agent + listeners | NOT RUN | Planning briefs only; quality gate failed | — |
| iOS / parity / two experiences | Local improvisation + taste, verified account/credit sync | Agent + owner | PARTIAL | Native composition and explicit account/balance/profile sync implemented; exact simulator/WASM PCM parity PASS; real Apple/payment/device qualification open | Full-product checkpoint |
| Release / discoverability / SEO | SSR/canonical/sitemap/OG, accessible routes, measured field performance | Agent + owner | PARTIAL | 13 axe scans pass; local lab only; public rich results, manual accessibility/CWV open | Full-product checkpoint |
| Release / legal + ops / handbook | Exact owner actions, rollback and reproducible handoff | Agent + owner | PARTIAL | [Handbook](OWNER_HANDBOOK.md) delivered; legal/provider decisions remain | Full-product checkpoint |
| Release / acceptance / paid launch | Musical, financial, platform/security gates all pass | Owner | FAIL | Quality failed; sales closed; production publication NOT RUN | — |


**Historical standalone-song checkpoint — 2026-10-20:** Improvisation/Q0 was paused at the owner's request.
Standalone song [Night Current](night-current.md) delivered locally: 2:01,
140 BPM, WAV/MP3 and player at 4212. Render/export/browser checks **PASS**;
human listening **NOT RUN**. No new training, spending or production integration.

- [x] Arrange and export the standalone instrumental with provenance and credits.
- [x] Verify audio files, Downloads copies and browser playback controls.
- [x] Owner replied “okay it is not bad”; one qualitative standalone-song observation, not Q0 acceptance.
- [ ] Demonstrate broader creative variety and successful controlled listening; do not template every song on Night Current.

**Q0 final review — 2026-10-20: musical recovery FAIL; requirement coverage PARTIAL.**
The owner rejected both latest owner-speech compositions at 4211: “Both still
bad.” This is a received negative judgment, not pending owner feedback.
[Final Q0 report](q0-final-report.md) consolidates all seven requested
steps, source files, playable outputs, licenses, actual tests, failures and
remaining limitations. Final verification passes for 732 retained file hashes,
25 five-condition exports and five latest candidate exports. Technical results
do not satisfy the musical-quality criterion. No production promotion, training,
paid services or later milestone. Stop this experiment series for review.

[Latest exact feedback](evidence/q0-final/owner-feedback.json).
Existing comparisons and plans remain frozen; the corrected reggae note remains
an unreviewed technical correction. The owner-speech pair is unchanged by it.
Independent scored listening, an accepted creative control and successful
musical recovery remain open. The following technical completions are not a
claim that Q0 passed.

- [x] **Q001 — PASS:** Freeze five authorized real inputs with plans, events,
  masters, instrument/vocal stems, hashes and loudness/clipping measurements.
- [ ] **Q002 — PARTIAL:** Audit completed; short drum-tail gating, limited
  recorded articulations and repeated component patterns measured. Human causal
  ranking of the robotic sound is not established.
- [ ] **Q003 — PARTIAL:** Fourteen unchanged instrument probes; eight local SFZ
  probes, exact replays and level-matched comparisons. Licensing reviewed for
  local testing; instrument realism judgments and production integration open.
  New guitar audit: 552 boundary pairs, six matched guitar probe pairs, eight
  exact replays. Isolated calibration reduces the maximum half-second boundary
  step to 0.54 dB; attack/decay and mix-balance judgments remain open.
  Full-mix follow-up: five candidates and 25 stems; guitar-only waveform change
  verified. No production promotion; attenuation changes existing mix balance.
  Single-layer alternative: positive ~0.15 dB boundary steps, exact existing
  mix preservation and one controlled accent pair. Forte timbre tradeoff
  requires listening; no production promotion.
  Owner subsequently answered “Neither is substantially better” for the guitar
  pair: improvement FAIL. Do not promote it as a quality fix.
- [ ] **Q004 — PARTIAL:** Deterministic offline expression transform and five
  A/C comparisons render and replay. V2 phrase arrival/release, coordinated
  bass/kick accents and genre-specific transition pickups now render in the
  full trial. Functional coverage PASS; musical acceptance remains open.
- [x] **Q005 — PASS:** GMD license/checksum and descriptive MIDI reference audit;
  official splits retained, no profile fitting or training.
- [ ] **Q006 — PARTIAL:** Five controlled A/B/C/D/E sets now render. B tests
  drum decay in an isolated source copy; E tests intact calls and rhythmic
  instrumental answers. Owner acceptance FAIL; no promotion.
  [Full trial](q0-five-arm-trial.md).
  A subsequent original-score study tests acoustic/hybrid palettes and authored
  expression, with intact calls and a recurring motif; no quality promotion.
  The latest copied-plan study tests padded vocal boundaries and shorter call
  sections; instrumental notes and expression stay fixed.
  V2 full trial supplies 25 matched mixes with source/tempo controls and
  packet-bound result validation; owner musical acceptance FAIL.
- [x] **Q007 — PASS:** Phrase-form study: twelve Q0 tests, 4,292 exact
  control/candidate event rows, five exact replays and comparison level checks. Earlier
  native regression results are retained separately. Browser form/decode
  checks pass; physical playback and headless WebKit clock remain separate.
  Subsequent sampler diagnostic: three native regression groups, 552 boundary
  pairs, unchanged forte/muted/piano controls, and exact reconstruction of the
  owner's 1,560,000-frame vocal stem.
  Latest full-mix follow-up: 13 Q0 tests, five exact replays, 4,244 event rows
  and 20 unchanged non-guitar stems. Master delta matches guitar delta within
  one PCM16 unit.
  Latest single-layer study: 14 Q0 tests, three native test groups, five exact
  old-mix re-renders, eight probe replays and one accent replay. All 1,278
  accent event rows have zero frame error; non-guitar stems are unchanged.
  V2 performance: 16 tests, three native groups, 8,264 event rows, twenty exact
  replays, 112 masters/stems decoded; five E native/WASM WAVs byte-identical,
  with 1,432 exact event rows. Seven descriptive acoustic-attack measurements.
  Linux follow-up: fresh GCC build and three native groups, five byte-identical
  E WAVs and 1,432 exact event rows. Permission-filtered review preparation and
  17 Q0 regression tests pass.
  Final form correction: complete-candidate and note-only downloads verified in
  both browsers for private/licensed packets; incomplete scores blocked.
  All 54 WAV entries and both packet IDs preserved, no audio regenerated.
- [ ] **Q008 — FAIL:** Owner rejects baseline, A/C expression, native/SFZ and
  the new five-condition packet, calling the latter “very robotic and bad quality.”
  No numeric scores, relative preferences or causal ranking inferred; no promotion.
  [Reference reassessment](q0-reference-reassessment.md): seven source
  hashes checked; f newly analyzed; direct listening/annotation remains NOT RUN.
  Independent comparative study and physical Intel Linux/iPhone/AudioWorklet
  execution remain **NOT RUN**; local Linux ARM64 and Node/WASM E rendering
  now **PASS**. Independent-review preparation PASS is not actual listening.
  [Original feedback](evidence/q0/owner-feedback.json);
  [guitar-pair rejection](evidence/q0-guitar-single/owner-feedback.json).
- [ ] **Q009 — FAIL:** Source-motif development and padded adjacent-word
  hooks render through the unchanged Q0 engine. Same instrument patches/gains,
  tempo, duration and mix; notes/form/voice placement change. Five corrected
  candidates had six intended motif notes; the final-score audit found one lost
  reggae note, now fixed and tested against actual performed events, with deterministic replay
  and actual native/Linux/WASM agreement. Prior full-packet creativity FAIL;
  latest owner-speech pair rejected as “Both still bad”; independent listening NOT RUN.
  [Report, files and reproduction](q0-source-development.md).
- [x] **Q010 — PASS:** Final motif/rest conflict reproduced and corrected;
  intended/performed trace linkage, 18 regression tests, one corrected native
  render with exact replay/WASM/Linux parity, and four unchanged plans. Existing
  packet preserved; sample-seed coupling measured, no musical quality claim.
  [Correction and evidence](q0-motif-completion.md).

- [x] **Q011 — PASS:** Final Q0 report, exact latest rejection and 732-file
  delivery verification recorded. Overall musical-recovery success **FAIL**;
  remaining requirements stay open and no later milestone is started.
  [Final report](q0-final-report.md).

**Research continuation — 2026-10-20:** After R0 and storage cleanup, the owner
requested continuing model development. Local R1 offline demonstration tooling
is implemented; corpus/live capture remain **PARTIAL**. R2/R3 model experiments,
third-party ingestion and paid compute retain their separate gates.
[Current R1 studio mix evidence](r1-mix-recording.md);
[phrase-response evidence](r1-phrase-response.md);
[live instrument evidence](r1-instrument-capture.md);
[offline demonstration workflow](r1-demonstrations.md).

**Earlier product authorization — 2026-10-18:** The owner's “continue with the
spec, finish everything” supersedes the earlier console-only increment and
M0a review stop for remaining local implementation. Continue the browser musical
improviser and available specification work without per-step approval; preserve
local changes, recordings, evidence and the immutable master. The
[prepared A + C session](prepared-session.md) connects the local phrase director to the mixer.
Human quality, actual hardware/venue evidence and M1 prerequisites for production
learned AI remain required. Phone and hosted-infrastructure work remain paused;
new paid compute, publication and monetization still need explicit authorization.


Last updated: 2026-10-20 (America/New_York). Latest validation: [Saved performances](saved-mixes.md); [Clean website build](vercel-clean-build.md); [Neon setup](neon-setup.md).
Latest audio validation: [Bounded audio wake-up](audio-resume.md).
Latest engine improvement: [Precomputed common interpolation coefficients](interpolation-table.md).
Latest research: [R1 studio mix recording](r1-mix-recording.md); [R1 private phrase-response pairs](r1-phrase-response.md); [R1 live instrument capture](r1-instrument-capture.md); [R1 offline action capture](r1-demonstrations.md); [R0 intelligence foundation](r0-report.md). Historical research: [Phrase articulation comparisons](phrase-articulation.md); [adapter effect and split audit](style-adapter-effect.md); [Blood Club GPU trial](blood-training-run.md).
Current priority: musical intelligence and training quality; Spotify/YouTube integration deferred.

Use this file for past work, open issues and future development. Detailed test
results belong in [progress](progress.md) and linked evidence reports.
The [specification completion ledger](spec-status.md) lists unfinished code
as well as missing quality/device/release evidence. Overall specification: **PARTIAL**.
The [master specification](../ai_improvisational_musician_master_spec_v1.md) remains
the source of truth and is not modified by this tracker.

## Product identity

- [x] BR01: Rename current app, packages, native/WASM engine, exports, scripts and active documentation to Jamloom; preserve saved data and historical evidence. [Validation](jamloom-rename.md). [Public release and renamed GitHub connection](brand-live.md).
- [ ] BR02 — PARTIAL: Owner reports purchasing `jamloom.com`; `jamloom-audio` confirmed live. Production origin prepared; private R2 access, CORS, lifecycle configuration and 10 provider gates PASS. Resend domain owner-confirmed Verified; hello sender/support Reply-To configured. Shared branded email templates pass 54 browser layout cases; real inbox clients/delivery remain NOT RUN. Canonical www origin, Vercel settings and live R2 CORS aligned; existing production release redeployed, live auth/redirect/origin checks PASS; [www validation](www-origin.md). Hosted account/email workflow, actual lifecycle expiry and scheduled cleanup remain NOT RUN. Trademark clearance is unverified. [Setup](production-domain.md), [R2 evidence](r2-live.md), [email setup](resend-setup.md), [templates](email-templates.md).

## Deployment reliability

- [ ] **DEP01 — PARTIAL:** Repair partial Emscripten directories restored by Vercel build cache. Failure reproduced; fresh/partial/warm bootstrap and preservation checks, full local build and bundle audit PASS. Cached production deployment and live page/engine checks PASS. Release branch is pushed and hosted CI passes; remote main awaits draft PR #1. Fix `66031e3`; [evidence](deploy-cache.md).

## Public interface

- [x] **UI01 — PASS (implementation/public validation):** Refine the voice studio, DJ workspace, account and catalogue layouts; 56 Chromium/WebKit layout cases, keyboard/form checks, 21 voice and 47 DJ regression checks pass. [Evidence](public-ui.md). Scoped Vercel deployment and live desktop/mobile checks PASS; physical-device and owner visual acceptance remain NOT RUN.

## Website analytics

- [ ] **AN01 — PARTIAL:** Install VisitorPing site `vp_QBDH92AC` once in the Next.js
  shared layout; preserve untracked offline studio and security settings. Local
  build, 14 tests, typecheck, secret audit, production deploy and public browser
  deduplication **PASS**.
  Provider activated automatically; both page views received HTTP 204. Exact ingestion
  and realtime origins allowed after confirmed CSP blocks. [Follow-up](brand-live.md).
  Confirm dashboard Test installation plus two-page Live Radar activity. [Evidence](visitorping.md).

## At a glance

| Milestone | Status | What is complete / what remains |
| --- | --- | --- |
| M0a — offline foundation | PASS | Portable engine, instruments, timing, WAV and automated tests |
| M0b — own sound into music | PARTIAL | Consented voice renders; formal recognizability observations missing |
| M0c — three musical strategies | PARTIAL | Owner accepts the current prototype as a start; production quality and formal listening remain open |
| M0d — Apple M5 portability | PASS | Native Mac and actual Linux arm64 tests; exact plans/events and 45 matching hip-hop/fixture WAVs; voice and other styles preserved |
| M1 — musical quality baseline | NOT RUN | Licensed multi-source cohort and blind packet workflow prepared; formal human evaluation missing |
| M2 — AI director benchmarks | PARTIAL | Offline import/fallback prerequisite complete; model integration and benchmark remain NOT RUN behind M1; separately authorized pretrained and style-adapter feasibility trials measured |
| M3 — iPhone Instant Remix | PARTIAL | Release app launches; owner recording/generation/playback, six phone tests, metrics and simulator flow pass; XCTest UI initialization, routes/lifecycle and production acceptance remain |
| W0 — browser Instant Remix | PARTIAL | Local WebAssembly app and Chromium/WebKit/Firefox technical flows pass; physical browser microphone and owner web listening remain open |
| M4 — live improvisation | PARTIAL | Prepared A/C session and live instrument/MIDI input implemented locally; continual phrase cycles implemented; physical timing, endpoint calibration and venue evidence remain |
| M5 — production and monetization | PARTIAL | Privacy/rights controls, production owner-preview deployment, migration/restore, hosted CI and Academy Stripe test transactions pass; permanent live billing, human/device acceptance, beta/demand and public commercial release remain |

`PASS` means the named deliverable has evidence. `PARTIAL` means some required
work or evidence is missing. `FAIL` means a performed check did not meet its
criteria. `NOT RUN` means it has not been executed or assessed. A checked box
closes that task only; it does not automatically pass its parent milestone.

## DJ studio development

- [x] **DJ27 — PASS (bounded start ordering):** [Actual deck metadata readiness](media-readiness.md).
  Manual Play waits for its own media metadata, starts once, preserves the existing
  ten-second deadline and cannot start a superseded track after cancellation.
  Three negative controls expose the old behavior; 44 unit checks pass per OS.
  Browser/build/PCM receipts and intermediate failures are retained in the report.
  Broader Linux WebKit reliability remains DJ14 **PARTIAL**, including a cue mismatch
  and two 2 GiB container OOM failures. R2/Resend, physical audio and listening stay deferred.

- [x] **DJ26 — PASS (local save/reuse implementation):** [Saved performances](saved-mixes.md).
  Explicit Save C, shared ten-session browser library, load into paused A/B,
  revalidation on load, cancellation/permission guards, quota retry and Voice
  studio deletion. Offline fragment links and WebKit select clipping repaired.
  Mac Chromium/WebKit and Linux Chromium: 39 session checks each. Linux WebKit:
  38 PASS and 2 capture checks NOT RUN; all 10 save/reuse checks pass. Final Next
  integration passes both Mac browsers. 44 fixture WAVs remain byte-identical.
  Linux WebKit manual-deck reliability remains FAIL; receipts are in the report. Full session recall, cloud
  sync, musical quality and venue acceptance are not included. R2/Resend deferred.

- [x] **DJ25 — PASS (bounded recovery scope):** [Audio wake-up deadline](audio-resume.md).
  All five resume sites time out and allow retry; late note failures cannot release
  a newer note. 41 unit tests per platform; Mac Chromium/WebKit and Linux Chromium
  pass 46 studio checks each. Linux WebKit passes the recovery cases but its full
  studio run **FAIL** on reload/crash; DJ14 remains open. Prepared sessions: 29
  checks per Mac browser and Linux Chromium; Linux WebKit **PARTIAL** (28 PASS,
  two capture checks NOT RUN). 44 unchanged offline WAVs; baseline event frames
  identical, fractional echo targets within 0.474 frame. Physical/listening/venue
  **NOT RUN**. Test setup failures and cleanup receipts retained.

- [x] **DJ24 — PASS (local-file host regression scope):** [Preload, routing and transport repair](media-preload.md).
  Connect before loading, use metadata preload, coalesce active pitch changes
  after pause, and gate native decoder input on pause while preserving effect tails.
  All four Mac/Linux Chromium/WebKit runs pass 43 studio checks; 38 unit checks
  per platform, 29 prepared-session checks per Mac browser, 34 unchanged offline
  WAVs, exact echo frames and prepared timing. Failed shared-context setup runs
  retained; isolated capability checks pass. Strict Linux
  WebKit repeats pass 60 cycles; active-rate local-file diagnostics pass 45.
  HTTP active-rate control **FAIL**, precise native cause and earlier screenshot
  freezes **PARTIAL**; physical/listening/venue **NOT RUN**. M1/M4/release stay open.

- [x] **DJ23 — PASS (bounded manual-start recovery):** [Playback failure handling](media-restart.md).
  Stuck and never-resolving native starts report an error and restore controls;
  cancellation/late results preserve newer playback while the other deck continues.
  34 unit tests on each platform; 42 studio checks each in Mac Chromium/WebKit
  and Linux Chromium; 24 unchanged WAVs and exact measured echo frames.
  At that checkpoint Linux WebKit startup/restart was **FAIL**, including a fresh-container
  reproduction without memory-limit events. Root cause **PARTIAL**; rejected
  native-loop/fresh-source workarounds retained. Physical/listening/venue **NOT RUN**.
  DJ24 subsequently passes the local-file regression; DJ14/DJ17, M1 and production remain open.

- [x] **DJ22 — PASS (instrument worklet validation scope):** [Actual browser instrument load](worklet-load.md).
  Sixty-second runs in Mac/Linux Chromium and WebKit: exact native PCM and all
  1,920 command frames, no captured sample gaps. 30 Mac unit / 4 Linux probe
  tests pass; six captures and playable excerpts retained. Coarse timing screens
  **FAIL** (3–13 ms maxima versus 2.667 ms); precise deadline qualification and
  cause **PARTIAL**. Chromium underrun snapshots report zero; WebKit API **NOT RUN**.
  Physical latency, full-session/venue and musical quality **NOT RUN**.
  This does not close DJ14, DJ17 or DJ20. Production engine unchanged.
  Follow-up E15 validates the optimized engine with four new exact worklet
  captures; coarse timing screens still **FAIL**. E16 adds four captures after
  cold-note optimization; three timing screens **FAIL**, one **PASS** for that run.

- [x] **DJ21 — PASS (bounded native callback scope):** [Actual macOS output callback](audio-callback.md).
  One minute on the M5's LG DisplayPort output route, 512 frames / 48 kHz:
  5,625 callbacks, exact offline PCM and command frames, no sample-time gaps,
  rejected notes or counted C++ allocations. Maximum 4.262 ms against 10.667 ms;
  speaker output muted. Calibration/self-tests, sanitizer and focused suite pass.
  Does not pass browser AudioWorklet, 128-frame deadlines, physical loopback,
  microphone round-trip, venue endurance or musical quality. DJ20 stays open.


- [ ] **DJ20 — PARTIAL:** [Live instrument load and deadlines](live-deadline.md).
  600 virtual seconds per run, all 13 patches, 32 voices, 60 identical programs,
  exact Mac/Linux/WASM PCM and command frames, native allocation checks and
  focused tests **PASS**. Strict offline no-overrun check **FAIL**: initial Mac,
  first Linux and Node WASM have delays beyond 2.667 ms; reruns are retained,
  not substituted for failures. Cause **PARTIAL**. Native device scheduling is
  now covered by DJ21 at 512 frames; instrument AudioWorklet execution is covered
  by DJ22, with coarse timing screens **FAIL**. Physical round-trip latency and
  venue endurance **NOT RUN**. No engine or musical-quality change is implied.


- [x] **DJ19 — PASS (validation and fallback scope):** [Linux browser validation and recording fallback](linux-browser.md).
  Linux Chromium session/manual suites pass 29/40 checks; 22 Mac/Linux WAVs
  match exactly. That Linux WebKit manual startup/repeat run was **FAIL** (DJ14); see DJ24 for the repair.
  Actual isolated Linux ARM64 browser execution; unavailable recording is visibly
  disabled in both studios and consented import remains usable. Native Mac
  capability controls pass. Linux WebKit's full session is **PARTIAL** because
  its build lacks MediaRecorder: two capture checks **NOT RUN**. Physical Intel
  Linux, microphone/MIDI, latency, formal listening and venue validation remain
  **NOT RUN**; this does not close DJ14/DJ17 or the full specification.

- [x] **DJ18 — PASS (technical):** [Cancellable prepared playback](start-cancellation.md):
  pending A/C start state, working Stop during resume, guarded stale errors,
  explicit retry, and consent withdrawal during pending C preview. 26 unit and
  56 final session checks, integrated/offline controls and ten unchanged piano
  WAVs. Before-fix and test-harness failures retained. DJ14/DJ17 remain open.

- [x] **DJ16 — PASS (technical):** [Rhythmic C echoes](beat-echo.md): eighth,
  dotted-eighth and triplet spacing from confirmed C tempo, retained manual value,
  disabled MIDI spacing while synced, and requested delay targets preserved when
  clearing mid-ramp across A/B/C/instruments. 26 unit, 80 DJ and 50 session checks;
  54 rhythmic tap peaks within half a frame, 24 exact post-clear peaks, six new
  WAVs and unchanged preceding output. Integrated/offline controls PASS.
- [ ] **DJ17 — PARTIAL:** [Startup repeatability and continuity diagnostics](beat-echo.md).
  One Chromium prepared-A signal assertion failed after a 300 ms wait; cause
  unconfirmed, later runs pass unchanged threshold. Corrected the timestamp-only
  dropout detector using an independent PCM counter: focused stress reproduced
  stale timestamps with continuous samples. Final session PCM checks PASS;
  failed receipts retained, physical/venue validation NOT RUN. DJ18 fixes a
  separate reproducible pending-start control defect; it does not establish the
  cause of the earlier 300 ms failure. DJ23 adds bounded manual-start failure
  handling; it does not qualify latency or prepared-session startup.

- [x] **DJ15 — PASS (technical):** [Performance C tone and echo](performance-effects.md):
  preview/bar-entry effects before C/Master gains, three MIDI Learn targets,
  cleared voice echoes on stop/deletion/consent and accurate preview-stop status.
  80 DJ, 46 session and 24 unit checks; integrated/offline browser audio, exact
  echo frames and playable comparisons PASS. Physical/listening/venue NOT RUN.

- [x] **DJ13 — PASS (technical):** [MIDI Learn](midi-learn.md): 23 allowed
  absolute CC controls, channel-specific assignment, pickup/manual rearm,
  clear/cancel/input lifecycle and existing audio/permission paths. 80 final DJ,
  38 session, 24 unit checks and integrated/offline behavior pass. Physical MIDI
  and latency NOT RUN; native Web MIDI unavailable in tested WebKit.
- [ ] **DJ14 — PARTIAL (intermittent Linux WebKit failures remain):**
  [DJ27](media-readiness.md) gates native Play on actual metadata readiness.
  Preserve the separate cue mismatch and 2 GiB test-capacity failures; later
  passing functional runs do not establish sustained transport reliability.
  [DJ25 evidence](audio-resume.md) retains a valid reload rejection after
  rapid pitch changes and a fresh-container browser crash later in the suite.
  Fresh run reached its 2 GiB memory limit without OOM kills; cause unproven.
  Earlier passing suites remain valid receipts, not proof of reliable repetition.
  [DJ24 repair](media-preload.md) passes full Mac/Linux studio checks and
  controlled local-file repeats. HTTP active-rate diagnostics still fail;
  precise native-code cause and venue reliability remain open. Historical
  failures below are retained, not reclassified as passing.
  [New minimal native-media probes](media-restart.md) reproduce EOF failure
  outside Jamloom with Blob/File and HTTP sources; a fresh-container Blob/File
  reproduction has no memory-limit events. Three candidate workarounds still
  fail local-file paths. DJ23 handles stalled starts without closing this defect.
  [Linux browser validation](linux-browser.md) reproduces an EOF restart
  stuck seeking at zero; full suite fails and focused repeats fail on iteration 2.
  Waiting for seek and decoder reload candidates also failed; neither shipped.
  A software-only audio sink removes missing-device errors but native media
  startup/repeat failures remain. Isolate Blob/range delivery and native media
  decoding before changing transport; later Linux WebKit manual checks NOT RUN.
  These traces extend, but do not establish the cause of, the prior Mac issue:
  investigate intermittent WebKit whole-track loop start:
  one timeout at paused 59.9 s before MIDI activation; final suite and 20 isolated
  repeats pass. Root cause unconfirmed; failure receipt and diagnostics retained
  in [MIDI Learn evidence](midi-learn.md). Another 15 cue/jog/rate sequences
  and two full WebKit runs passed on 2026-10-19 ([evidence](performance-effects.md));
  cause remains unconfirmed. Fifteen further integrated sequences pass in
  [startup-cancellation validation](start-cancellation.md). Do not call venue looping validated.

- [x] **DJ12 — PASS (technical):** [Deck tone and echo](deck-effects.md):
  independent A/B effects including prepared A, post-effect mute/crossfader,
  cleared delay buffers on reset/unload/permission withdrawal and Pause all.
  70 DJ and 38 prepared-session browser checks; 23 unit checks, offline/integrated
  site, exact echo frames and playable dry/echo WAVs. Listening/venue NOT RUN.

- [x] **DJ11 — PASS (technical):** [Major/minor context](session-modes.md):
  all twelve tonics, seeded major progressions and scale-bound answers, validated
  version 1.7 plan import/export, explicit mode selection and C invalidation.
  288 native plans, eight Mac/Linux/WASM comparisons and browser/offline checks;
  historical minor output unchanged. Perceptual quality NOT RUN.

- [x] **DJ10 — PASS (technical):** [MIDI instrument input](midi-input.md):
  explicit single-input permission/selection, note velocity, per-channel sustain,
  channel-10 drum/percussion mapping and safe disconnect/cancellation. Synthetic
  MIDI drives real C++ worklet audio in browser and disconnected-server tests;
  integrated desktop/mobile controls checked. Physical MIDI hardware NOT RUN.

- [x] **DJ08 — PASS (technical):** [Talk bass and extra percussion](talk-bass.md):
  shared C++ original formant synth with OO/AH/EE control, low C2 register, clap,
  rimshot, low tom and shaker; twelve pads total. Local `pipe.mp3` measurements,
  native Mac/Linux/WASM checks, browser/offline coverage and three original demos.
  Reference rig identification PARTIAL; sound similarity/listening NOT RUN.

- [x] **DJ07 — PASS (technical):** [Instrument tone and echo](instrument-effects.md):
  real low-pass tone, three fading echoes, manual spacing, dry reset and mute-safe
  routing for keys/pads. 46 DJ checks, 19 unit checks, 40 voice regressions and
  integrated site checks PASS; playable piano pairs and timing/waveform evidence
  retained. Human musical quality and physical latency remain NOT RUN.

- [x] **DJ05 — PASS (technical):** [Console and live instruments](dj-console.md):
  rotating/joggable platters, cue/hot cues, ±16% pitch/key lock, manual tempo match,
  full-track loops, three-band EQ, 88-key piano, nine melodic patches and eight
  drum pads, sustain/velocity/level/panic. Actual Mac/Linux/WASM and browser audio
  evidence recorded: 42 DJ browser checks, 18 unit checks, 40 voice regressions,
  15/15 CTest suites per native platform, sanitizer and bit-identical PCM PASS.
  Professional/artist-reference quality remains NOT RUN.
- [ ] **DJ06 — PARTIAL:** Fixed MIDI input mapping is implemented by DJ10;
  instrument tone/echo is covered by DJ07, deck tone/echo by DJ12 and absolute CC
  MIDI Learn by DJ13 and C effects by DJ15. Physical controller validation, human audition, relative
  encoders/custom pad layouts, audible scratching, beat-sized loops and headphone
  cue routing remain open. Whole-track loop reliability is tracked in DJ14.

- [x] **DJ01 — PASS:** [Manual two-deck foundation](dj-mixer.md): actual local
  playback, seek/levels/crossfader/master, stereo meter, permission and unload,
  failed-replacement preservation, interruption recovery and prepared offline
  reload. 16 unit checks, 26 DJ browser checks and 40 voice regressions PASS.
- [x] **DJ09 — PASS (technical):** [Prepared A + C session](prepared-session.md):
  shared C++ absolute bar grid, context-aware phrase plan, real scheduled browser
  audio, capture/import, preview, C fader/stop, safe cancellation/failure and
  disconnected-server generation/playback. Native Mac/Linux/WASM agreement and
  short callback continuity checks recorded. No learned model or quality claim.
- [ ] **DJ02 — PARTIAL:** Prepared A/C now share the AudioContext clock using the
  shared C++ bar grid; tempo/triad estimates plus mandatory manual confirmation.
  Remaining: general beat tracking, modulating/chord-aware harmony, unified A/B/C
  transport, sample-frame live note/chop scheduling and tempo changes in flight.
- [ ] **DJ03 — PARTIAL:** Consented capture/import while A plays, source-driven C,
  manual preview/entry/level/stop, local fallback and failure isolation work in
  Chromium/WebKit. Physical microphone/session check and learned-director
  automation/quality remain NOT RUN; synthetic capture is not physical evidence.
- [ ] **DJ04 — PARTIAL:** Automated Apple M5 browser sessions, prepared offline
  playback, CPU block timing and repeated transport checks PASS. Actual Linux ARM64 browser coverage is recorded in DJ24/DJ25; physical Intel
  Linux, physical latency, long-session glitch checks, cue/device routing and
  human musical evaluation remain NOT RUN. Cached-page tests do not pass venue readiness.

## Existing product work — local specification work active; phone and hosted infrastructure paused

- [x] **C01 — PASS:** Ran the owner-authorized $10 pretrained music experiment
  on one Vast RTX 3090: ten successful 30-second hip-hop/club takes, pinned
  timing/memory/waveform evidence, verified retrieval and deletion. Observed
  debit about $0.09; final invoice reconciliation remains **PARTIAL**.
  [Trial report](cloud-music-trial.md). No cloud voice upload, training,
  production integration or M1/M2 gate closure is implied.
- [ ] **C02 — PARTIAL:** [Owner audition of the cloud trial](../renders/cloud-trial-20261018/review/index.html): owner says clips are
  “getting better” and requests occasional, context-dependent human voice.
  Formal realism, groove, variety, transitions and endings ratings remain missing.
  Stable Audio comparison requires gated model access and terms acceptance.
- [x] **C03 — PASS:** Six local selective-voice arrangements over retrieved club/hip-hop
  beds, six repeating-voice controls, stems and 18 matched audition files. Source
  fidelity, event/WAV repeatability, export safeguards and two-browser playback
  checked. [Evidence](voice-research.md). Rule-based research; no cloud speech
  processing, new rental, training or production AI integration.
- [ ] **C04 — NOT RUN:** [Audition the selective-voice comparisons](../renders/voice-research-20261018/review/index.html)
  for natural entrances, intelligibility, groove and enough instrumental space.
  Record timestamps; technical checks do not establish musical quality.
- [ ] **C05 — NOT RUN:** Learned contextual arrangement and perceptual novelty:
  verified phrase/beat placement, varied musical development and appropriate
  voice presence. Requires quality evidence before production AI integration;
  current energy/grid heuristics do not satisfy this gate.
- [ ] **C06 — PARTIAL:** [Source-led musical development](reference-xyz-analysis.md):
  x/y/z are the owner's style/quality targets. Call & Response now preserves
  chronological phrase rhythm and energy accents across a two-bar answer, with
  a shifted/harmonized return and bass reinforcement. [Four owner comparisons](source-motif.md)
  and Mac/Linux/browser agreement PASS. Owner says After feels “More connected”
  (informal listening PARTIAL). Formal listening, broader style coverage,
  adaptive form/voice roles, expressive pitch contours and reference-level quality
  remain open; reference measurements do not establish listening or training rights.

- [ ] **C07 — PARTIAL:** [Style-adapter trial](style-training-retry.md):
  owner-authorized replacement completed actual RTX 3090 training (250 steps),
  verified adapter/checkpoint, exact base repeat, four changed matched pairs and
  two-browser review. Decode headroom corrected in fresh copies; 25 local checks
  PASS. Both rentals/key cleanup PASS; observed combined debit $0.193221, final
  invoice NOT RUN. Dataset is five provisional excerpts, not a verified corpus;
  formal quality and production advancement remain open.
- [ ] **C08 — NOT RUN:** Audition [four concealed adapter comparisons](http://127.0.0.1:4193/review/)
  for musicality, reference direction, voice artifacts, groove, development and
  endings. Record pair/version/timestamps; waveform differences are not quality.
- [ ] **C09 — PARTIAL:** [Local waveform diagnostics](style-waveform-diagnostics.md)
  PASS: calibrated 40-pair training-excerpt scan, internal repetition and two-seed
  measurements, three tests and protected-file checks. No training-excerpt flags;
  repeated windows in both second-seed bass takes need listening review. Curate
  verified musical windows, captions and session groups; independently evaluate
  perceptual copying and generalization. Detailed automatic captions proved unstable. Source-to-response
  learning also needs appropriate paired examples; a style adapter does not
  implement that behavior. Further paid rentals need separate authorization.

- [ ] **C10 — PARTIAL:** Source-contour research completed with four matched
  comparisons; actual Mac/Linux 15/15 suites, 65 exact cross-OS WAVs and native/
  browser agreement PASS. Owner said **“No clear difference”**; audible benefit
  not established, promotion FAIL. Candidate retained as a patch and playable
  research artifacts; original studio engine restored. No new model training.
  Prioritize paired phrase/response examples, reviewed session splits and real
  preference evidence for C05/C09. [Evidence](source-contour.md).

- [ ] **C11 — PARTIAL:** Approved Blood Club trial executed: 16 training clips,
  verified 80/160-step checkpoints, 13 retrieved WAVs, exact base repeat, 38 local
  regressions and rental/key cleanup PASS. Fixed decimal checkpoint-name loading.
  Four concealed A/B/C groups at `http://127.0.0.1:4195/review/`; no strong training
  waveform matches, but repetition flags remain. Paired annotations, independent
  generalization, human preference and production acceptance remain open; no
  checkpoint promoted. Observed debit about $0.12; final billing PARTIAL.
  [Execution evidence](blood-training-run.md).
  [Local follow-up](style-adapter-effect.md): bass/funk remain strongly
  waveform-correlated with base; independent source-group split **FAIL** and
  two cross-split windows flagged. Five diagnostic tests, repeated 64-pair audit,
  exact legacy-result agreement and four playable reference crops **PASS**.
  Do not treat greater waveform change or this same-source holdout as quality proof.

- [x] **C12 — PASS (technical):** [Offset-resistant phrase analysis](analysis-offset.md).
  Correct attacks/pauses/pitch despite constant electrical offset without editing
  the recording. Old-library failure reproduced; Mac/Linux 15/15 suites, sanitizer
  and 12 WASM comparisons pass. 70 exact cross-platform WAVs; 65 original-input
  WAVs unchanged, six saved-score replays. New musical benefit and physical
  microphone/browser interaction **NOT RUN**; C05/C06/C11 and M1 stay open.

- [ ] **C13 — PARTIAL:** [Phrase articulation candidate](phrase-articulation.md):
  four concealed A/B pairs at `http://127.0.0.1:4196/review/`. Piano answer note
  lengths follow phrase spacing; all other events remain intact. Five tests,
  eight actual Mac/Linux imports, 40 exact WAVs and 16 matched/HTTP-decoded review
  files **PASS**. Default engine preserved. Human benefit, generalization and
  promotion **NOT RUN**; this is rule-based research, not further model training.

- [x] **C14 — PASS (technical):** [Sustained-note period selection](pitch-period.md).
  Stop later period multiples selecting the wrong pitch/key; 180 known-tone
  cases, Mac/Linux suites, sanitizer and 12 WASM comparisons pass. 74 exact
  cross-platform WAVs; 65 owner/fixture WAVs unchanged; six saved-score replays.
  Four of 20 licensed speech inputs change selected tonic and have fresh renders;
  their pitch accuracy/listening **NOT RUN**, frozen study preserved. No learned
  behavior or production-quality advancement is inferred.

- [x] **C15 — PASS (technical):** [Offset-resistant vocal pause detection](chop-offset.md).
  Center crop energy so constant recording offsets do not hide pauses and force
  premature fallback slices; retain original PCM and edge selection. 48 controls,
  Mac/Linux 15/15 suites, sanitizer, 107 exact cross-OS WAVs, 17 WASM comparisons
  and 11 saved-score replays pass. All 65 owner/fixture WAVs preserved. One of
  20 licensed speech sources changes crops; human benefit **NOT RUN**. Frozen
  evaluation and prior reviews remain intact; no new training or paid compute.

Latest platform design: [ADR 0002](decisions/0002-web-platform-auth-and-storage.md).
Owner selected Vercel, Better Auth, Neon PostgreSQL Free, R2 and the Next.js shell,
with private generation plus a reviewed public catalogue. Keep the database free;
no paid upgrade without owner approval. The owner chose email/password sign-in and
Resend for account email. [Local implementation/evidence](web-accounts.md)
now exists; [Neon Postgres is configured and tested](neon-setup.md) under the
owner's specific 2026-10-19 setup authorization. R2 provider checks now pass;
Resend sender/reply wiring is prepared with owner-confirmed domain verification.
Vercel deployment and live email delivery remain outstanding.

- [x] **W08 — PASS:** Document hosting/auth/database/object-storage boundaries, private save/public submission separation, logical model and upload/deletion lifecycle.
- [ ] **W09 — PARTIAL:** Next.js shell, Better Auth email/password, Resend adapter, generated auth schema, private metadata queries, migration safeguards and local Postgres/browser tests and bounded expired-auth cleanup implemented. Live Neon schema and localhost account/library end-to-end checks PASS; Resend delivery, hosted app execution, preview/production isolation, cleanup scheduling, database compute/transfer budgets and overload limits remain. [Neon evidence](neon-setup.md). [Account evidence](web-accounts.md); [cleanup evidence](auth-cleanup.md).
- [ ] **W10 — PARTIAL:** Explicit private save, checksum/WAV validation, all seven strategies, atomic quotas, owner-scoped playback/download, retryable deletion and bounded cleanup implemented. Local Postgres/files, 20 unit/integration checks and ten workflows in each Chromium/WebKit pass. Live R2 adapter, browser CORS, signed-header enforcement, late-write master isolation and lifecycle configuration now PASS; actual age expiry/reconciliation, hosted account workflow, scheduling and cost/overload validation remain NOT RUN. [Local evidence](private-account-audio.md), [live R2 evidence](r2-live.md).
- [ ] **W11 — PARTIAL:** Local submission/revision review, filters/search, track pages, persistent player, private playlists, reports and withdrawal implemented; 28 unit/integration checks and 16 catalogue browser checks PASS. Withdrawal recovery, stale-review and displayed-report-batch safeguards also implemented and tested. Hosted publication, actual permission/quality review and moderation operations remain NOT RUN. [Initial evidence](reviewed-catalogue.md); [recovery evidence](catalogue-withdrawal.md).

The owner changed priority to “first lets make it web version of this” on
2026-10-18. **Phone work is paused by owner request.** Existing phone results and
unresolved device gates are preserved; this change does not mark them passed.
The current web deliverable and evidence are in [web Instant Remix](web-instant-remix.md).

- [x] **W01 — PASS:** Compile the shared engine to WebAssembly in an isolated SDK; preserve the master, fixture and owner source. Seven browser styles match native Mac plans/events/WAVs exactly in Chromium and WebKit.
- [x] **W02 — PASS:** Consent, browser recording/import, waveform/2–5 s trim, three takes/club/funk/call-response/hybrid, regeneration, cancellation, playback, WAV downloads and responsive desktop/mobile layout implemented and automated flows checked.
- [x] **W03 — PASS:** Atomic local library, integrity verification, explicit scoped/all deletion, quota handling and ten-session limit. WebKit byte-buffer storage compatibility fixed. Original inputs are not persisted or uploaded.
- [x] **W04 — PASS:** Reproducible build, isolated local server, public-file/notice audit, native regression checks and committed browser/portability evidence.
- [ ] **W05 — NOT RUN:** Owner browser microphone and audible playback on the actual preferred browser; headphone/device switching and browser background behavior on real hardware. Fake microphone automation is not this gate.
- [ ] **W06 — NOT RUN:** Owner listening to web mixes, especially experimental/club/funk, and the already-required diverse blinded M1 cohort. No musical-quality inference from identical WAVs.
- [ ] **W07 — PARTIAL:** Firefox 151.0 full workflow and seven exact native/Firefox styles PASS; installed Safari and mobile browser hardware coverage remain NOT RUN; optional offline caching and installation support PASS; manifest/icons and Chromium installability diagnostics pass at root/site scopes; physical installed-app launch, public HTTPS hosting and release approval remain NOT RUN. No deployment is authorized or performed in this web pass. [Installation evidence](web-installation.md); [offline evidence](offline-studio.md); [Firefox/recovery evidence](web-recovery.md).

[Native app and validation](ios-instant-remix.md),
[release readiness](release-readiness.md), and
[live research gate](live-research-protocol.md) track the 2026-10-18 local
implementation authorized by “continue finish the spec all the way.” Missing
listening data, device observations, model prerequisites and release approval
are not supplied by this instruction. The master remains unchanged.

## Next: review the current music

Latest [Blood Club training comparisons](http://127.0.0.1:4195/review/): four
concealed A/B/C groups, matched to −22.2 LUFS. Choose a preferred version or no
clear winner, with awkward timestamps. **Technical PASS; listening NOT RUN.**
Both checkpoints remain research candidates. [Run evidence](blood-training-run.md).

Previous [instrument and groove comparisons](../renders/sustained-instruments-20261018/review/index.html):
eight matched before/after pairs, isolated instruments and vocals. **Listening NOT RUN.**

Previous [recorded guitar comparisons](../renders/guitar-20261018/review/index.html):
eight matched before/after pairs, isolated guitar and unchanged voice stems.
Technical gates PASS; listening NOT RUN.


Latest [eight call-response/hybrid mixes](../renders/creative-strategies-20261018/review/index.html)
are loudness matched with voice stems. Technical gates PASS; listening NOT RUN.


Latest [four Funk seeds](../renders/funk-20261018/review/index.html): distinct note
structures, two preserved clean hooks each, loudness-matched mixes and isolated
voices. Technical checks PASS; human listening NOT RUN. Available in the web
studio as Funk. [Evidence](funk.md).

Previous [hip-hop before/after pairs](../renders/hiphop-diversity-20261018/review/index.html):
four seeds at matched loudness. Hip-hop now varies chord cycles, coordinated
bass/kick/chord rhythms and swing, with recurring phrases and developed returns.
**Technical variety: PASS; perceived variety and new listening: NOT RUN.**
This is a bounded rule bank; combinations can repeat. [Evidence](hiphop-diversity.md).

Latest [voice and instrumental comparisons](../renders/voice-research-20261018/review/index.html):
six 30-second club/hip-hop arrangements, matched repeating-voice controls and
instrumental-only options. Owner requests performer-level craft and selective
human voice; this is a quality target, not an artist-imitation or cloning task.
**Local technical checks: PASS; new voice-mix listening: NOT RUN.**
[Research evidence and limitations](voice-research.md).

Latest [v7/v8 listening comparison](../renders/voice-club-v8/review/index.html):
three before/after pairs plus bass/drum/voice pairs and the reference. The owner
requested all three improvement areas; that is not an acceptance rating. Bass
balance/harmonics, drum impact/decay, transitions and pause-ended vocal selection
are implemented. Stem exports now preserve the master's instrument takes.
**V8 listening: NOT RUN; production quality: PARTIAL.**
[Current evidence](club-refinement.md).

New [club listening page](../renders/voice-club-v7/review/index.html): three original
36-second electronic arrangements, matched reference/previous mix and isolated
instruments. Drops at 0:10 and 0:24. **Club listening: NOT RUN.** The latest
request is production-level quality in the direction of Blood Club; the new
palette/form are implemented, without claiming reference similarity or production
acceptance. [Evidence and limits](club-direction.md).

Local [listening page](../renders/voice-articulation-v4/review/index.html): v3/v4 pairs
and six alternate-seed mixes plus isolated piano/drum comparisons at matched
levels. Earlier reference auditions
remain linked. V4 piano/drum feedback: **PASS** (informal owner acceptance).
The [one-command recording session](../renders/recording-workflow-v5/index.html)
provides three mixes and downloads; its new conversion has not received a
separate listening assessment.
Audio links work in this checkout; private recordings are intentionally absent
from Git and will not appear in a remote repository viewer.

Latest listening feedback (2026-10-17): “they are fine,” in response to the v4
piano/drum comparison question. Prior overall feedback: “for now they are okay
but we have to improve in a production quality but as a start they are fine.”
**Overall owner review: PARTIAL.**
This accepts the prototype as a starting point. It does not establish per-style,
per-seed or production-quality acceptance. The next quality priorities remain
instrument realism/articulation, coherent arrangements, clean vocal treatment
and evaluation across diverse consented inputs.

- [ ] **N01 — PARTIAL:** General prototype feedback received. Complete the review
  of all three new styles. Record timestamps and
  separate judgments for instrument sound, groove, coherence, ending and enjoyment.
  Owner supplies observations; development work records and acts on them.
- [x] **N02 — PASS:** The reported piano/drum concern has informal owner
  acceptance on v4: “they are fine.” Acoustic samples, three piano dynamics,
  alternate takes and room treatment are implemented. Production realism and
  diverse-input assessment remain open under E01/M1; no rating was invented.
- [ ] **N03 — PARTIAL:** Resolve experimental's awkward passages. Fewer melody
  notes, longer bass notes and better-spaced chops are implemented; listen for
  remaining problems before closing this issue.
- [ ] **N04 — PARTIAL:** Confirm the varied openings and new break/return structure
  feel intentional across seeds 4123–4125. Code coverage is not listening evidence.
- [ ] **N05 — NOT RUN:** Rate whether the original speech remains recognizable
  in each style. Waveform preservation passes, but intelligibility is unmeasured.
- [ ] **N06 — PARTIAL:** Club v8 adds bass harmonics, revised drum balance/decay,
  build/return accents, longer deduplicated voice fragments and matched comparisons.
  V4 piano/drums have prior owner acceptance; club listening/reference similarity,
  formal quality, recognizability and diverse-input listening remain open.
- [ ] **N07 — NOT RUN:** Audition v8 club bass balance, drum impact, texture, voice
  clarity and transitions at 0:10/0:17/0:24; record exact version/timestamp and
  desired change before claiming this meets the requested production direction.

Record against [club v8](club-refinement.md) or the relevant prior revision, with the exact
filename/seed, timestamp, observation, desired change and eventual evidence.
Do not close N02–N05 merely because another implementation is committed.

## Completed development

- **2026-11-08 — PASS recovery and local hardening; PARTIAL release:** Recovered the consumed November 2 request/cleanup receipts, refreshed provider/Apple/billing evidence, and committed bounded capacity GET recovery and safe guardian diagnostics (`3849153a`). 213 site tests and 38 isolated checks, typecheck/build/audit and fresh one-request harness dry runs pass. New hosted execution requires the prepared $0.75 permit. [Report](evidence/release-recovery-20261108/report.md).

- [x] **2026-10-23 — Runpod technical setup:** Both products generated real cloud audio with verified R2 receipts; fixed driver placement, storage URL shape, terminal failure handling and repeat provisioning. All workers disabled after testing. [Evidence and remaining hosted gates](runpod-setup.md).

- [x] **2026-10-22 — Live DJ sampler and release preparation:** Native consented four-second microphone capture, selected-deck playback/stop/clear and paired-web sampler controls; fixed-memory audio publication and cancellation; 0.3.0 Developer ID release candidate and truthful website download/setup section. Portable/native/browser/site checks, actual two-source routing and scoped owner listening/recovery pass. The real 60-minute run and capture-only wake lifecycle also pass; external release and deferred hardware gates remain tracked above. [Report and evidence](live-dj-finish.md).

- [x] **2026-10-21 — Private action replay:** Clocked, backwards-compatible instrument traces; captured sequencer commands without per-note callback allocation; bounded local source decoding and A/B/C/instrument reconstruction. Browser capture/CLI replay and regression evidence: [report](mix-action-replay.md).

- [x] **2026-10-21 — Live Source local implementation:** Mac companion selects one audio process and stereo output; private tap suppresses original output while read, with stop/error/sleep/paired-disconnect cleanup. Fixed-buffer native EQ/filter/echo/roll and confidence-gated percussion; authenticated loopback control with exact origins, 15-minute tokens and 5-second heartbeat timeout. Packaged app launch, portable DSP/sanitizers, Swift security tests, real HTTP/browser controls and muted browser fallback PASS. Native capture/hardware/listening, hosted HTTPS pairing and public signed distribution NOT RUN. GitHub-only delivery. [Report](live-source-companion.md).

- [x] **2026-10-21 — Hardware deck design and music curation:** Original raised platters, graphite chassis, recessed displays and stable hover/focus outlines across homepage, studio and Academy. Read-only Aurowall catalogue reduced from 94 to 72 music tracks; excluded categories cannot stream by old IDs. Muted Chromium/WebKit transport, responsive/axe, simulated touch and reduced-motion checks PASS; build, typecheck, bundle audit, 35 site and 102 web tests PASS. Runtime `c308eea` deployed READY with exact hosted assets/gates and full CI `39676250203` PASS; human checks deferred. [Report](deck-hardware-and-curation.md).

- [x] **2026-10-21 — Inline payments and Aurowall music:** Implementation `5587563`, disclosure/runtime `a06151f` deployed READY with full CI PASS. Embedded Stripe purchase/decline/retry/refund/repurchase/disputes and permanent production webhook fixture PASS. Read-only 94-track Aurowall catalogue, explicit homepage playback, online DJ selection and linked partnership; real R2 Chromium/WebKit seeking/playback, responsive/axe and muted output PASS. TODO, progress, rights/privacy and owner configuration updated. Existing release holds remain; authenticated hosted music UI and human/live-charge acceptance are not claimed. [Report](inline-payments-aurowall.md).

- [x] **2026-10-21 — Academy automated release completion:** Runtime `c74ad49` deployed READY with full hosted CI PASS. All ten silent Chromium/WebKit 2/5/5/30/60-minute recording, download, assessment/account-save and decoded PCM/hash checks PASS. Fixed bounded stale worklet timestamps without changing audio; original failures retained. Permanent Aurowall test/live configuration, actual hosted test purchase/refund, non-payment live delivery, production schema/backup restore and scheduled retries verified. Human checks deferred; merchant/live-charge/mailbox acceptance and public sales remain open. [Release report](academy-release-checks.md), [recording evidence](evidence/academy-endurance-silent/browser.json).

- [x] **2026-10-21 — Academy release checks:** Full hosted CI passes after `b4e03e5` / `19ae151`; reviewed production migrations and private backup restore pass; owner-preview deployment READY and first lesson accepted. Actual Aurowall Stripe test purchase/decline/refund/repurchase/dispute and signed callback checks pass. Both browsers pass two/five-minute assessments and decoded recording checks. 30/60-minute runs stopped after owner reported unwanted speaker playback; audible runner now requires an explicit opt-in. Public sales, full human/hardware evidence and permanent hosted billing remain open. [Report and receipts](academy-release-checks.md).

- [x] **2026-10-21 — Academy local course expansion:** 20 runnable lessons across six stages, shared-clock course transport, live instrument layering, bounded private set recording, explicit knowledge checks, prerequisite-complete badge and corrected v2 audio. 96 web + 12 Academy/DB + 31 site tests, build/typecheck/audit and broad/focused Chromium/WebKit evidence pass. Human learning, long endurance, providers and release remain open. [Implementation and exact limits](academy-completion.md).


Entries follow implementation order. Historical results apply to their revision;
current platform results are in [the refinement report](evidence/club-refinement/report.json).
The [evaluation preparation report](evidence/evaluation-preparation/report.json)
adds an eighth passing suite and confirms the unchanged renderer/audio.

| Done | ID | Status | Development | Commit / evidence |
| --- | --- | --- | --- | --- |
| [x] | WEB-BUILD | PASS | Build the studio from tracked sources before site preparation; isolated SDK/Python/CMake bootstrap, clean Mac/Amazon Linux builds, seven unit tests each, exact seven-style browser audio and CI regression job. Actual Vercel/remote CI NOT RUN. | [Evidence](vercel-clean-build.md) |
| [x] | DJ13 | PASS | MIDI Learn with channel-specific pickup, bounded controls and real audio/offline checks | [Evidence](midi-learn.md) |
| [x] | DJ12 | PASS | Independent deck tone/echo, safe buffer clearing, browser timing/PCM and offline checks | [Evidence](deck-effects.md) |
| [x] | DJ08 | PASS | Original Talk bass, four percussion voices, local reference analysis and portable/browser audio checks | [Evidence](talk-bass.md) |
| [x] | DJ07 | PASS | Local instrument tone/echo, measured browser timing, stereo sweep fix and playable piano pairs | [Effects evidence](instrument-effects.md) |
| [x] | P01 | PASS | C++17 foundation, sample-frame scheduling, polyphony, WAV output, validation and deterministic tests | `02d0e18` · [M0a](m0a-report.md) |
| [x] | P02 | PASS | Input decoding/resampling, onset analysis, three rule-based styles, clean hooks, stems, score exports and C ABI | `5837dfa` · [architecture](remix-architecture.md) |
| [x] | P03 | PASS | Transfer archive, supplied speech fixture and reviewed-branch handoff packaging | `5837dfa`, `1cb2e92` · [handoff](mac-agent-handoff.md) |
| [x] | P04 | PASS | Actual M5 release/sanitizer execution, original cross-OS comparison and isolated build interpreter | `64e4185` · [portability](mac-portability.md) |
| [x] | P05 | PASS | Import and technically validate the owner's consented voice; preserve original M4A and PCM conversion | `bac1bf4` · [voice trial](voice-trial.md) |
| [x] | P06 | PASS | Prevent duplicate chop starts and chops masking complete speech hooks | `b29fb74` · [spacing evidence](evidence/vocal-spacing/report.json) |
| [x] | P07 | PASS | Fourteen pinned CC0 instrument samples, provenance/license ledger and integrity verification | `176b9b9` · [acoustic revision](acoustic-review.md) |
| [x] | P08 | PASS | Seeded clean-speech, instrumental and fragment openings; reduced high-note density | `176b9b9` · [acoustic revision](acoustic-review.md) |
| [x] | P09 | PASS | Full local signal analysis of Down, Question and Blood Club; selected matched-level excerpts | `48342ca`, `2260689` · [reference analysis](reference-analysis.md) |
| [x] | P10 | PASS | Actual rhythm-section breaks, varied returns, nearby chord inversions and shorter melodic responses | `2260689` · [v2 changes](arrangement-review.md) |
| [x] | P11 | PASS | Velocity-dependent tone, instrumental early reflections and 80 ms vocal breathing room | `2260689` · [v2 changes](arrangement-review.md) |
| [x] | P12 | PASS | Fresh M5 release/sanitizer and Linux arm64 release: seven suites each; exact plans/events and 15 identical WAVs | `2260689` · [comparison](evidence/arrangement-review/portability-report.json) |
| [x] | P13 | PASS | Nine new owner-voice mixes, twelve stems, a baseline, 15-file review page and browser playback checks | `2260689` · [audio/browser evidence](arrangement-review.md) |
| [x] | P14 | PASS | Shuffled baseline comparison tools, blank ratings and preregistered evaluation protocol | [Protocol](evaluation-protocol.md) · [pilot preparation](evidence/arrangement-review/listening-preparation.log) |
| [x] | P15 | PASS | Smoke-test overwrite protection and comparison of mix settings | `2260689` · [verification](evidence/arrangement-review/report.json) |
| [x] | P16 | PASS | Pause-aware vocal crop endings and attack pre-roll, four-rate regression, fresh M5/Linux validation and nine voice mixes | [v3 evidence](vocal-boundaries.md) |
| [x] | P17 | PASS | Three recorded piano dynamics, two piano/drum takes, 53 pinned samples, release-test identity fix, fresh M5/Linux checks and matched comparison | [v4 evidence](instrument-articulation.md) |
| [x] | P18 | PASS | Exclusive staged exports, completion hashes, C ABI/CLI cancellation, collision/interrupt tests and extensible WAV decoding | [Workflow evidence](workflow-hardening.md) |
| [x] | P19 | PASS | Actual consented M4A conversion, three-style/stem workflow, browser playback and separate-prefix blind pilot | [Workflow evidence](evidence/workflow-hardening/report.json) |
| [x] | P20 | PASS | 33 offline timing/RSS trials; current M5/Linux release and M5 sanitizers; 18 identical cross-OS WAVs | [Benchmark](evidence/workflow-hardening/benchmark.json) |
| [x] | P21 | PASS | Pinned Linux/macOS CI matrix and cross-OS comparison recipe prepared and locally checked; hosted execution remains open | [Workflow](../.github/workflows/core.yml) |
| [x] | P22 | PASS | Frozen consent/hash/rubric batch, three seeds, retained failure counts, distinct answer codes, actual owner pilot and eighth M5/Linux test suite | [Evaluation preparation](evaluation-batch.md) |
| [x] | P23 | PASS | Original 14-sample electronic bank, club form and source-driven bass, stem-consistent kick ducking, CLI/C ABI/import/schema/CI support; nine M5/Linux suites, exact WAVs and eight-player comparison | [Club evidence](club-direction.md) |
| [x] | P24 | PASS | Club v8 bass/drum revision, transition accents, pause-ended deduplicated crops; corrected stem take identity; nine M5/Linux suites, current portability and 13-player comparison | [Refinement evidence](club-refinement.md) |
| [x] | P25 | PASS | Native Instant Remix app: consent, record/import, waveform/trim, worker C ABI, three styles/club, replay/regeneration, saved sessions, WAV sharing/deletion and verified recovery | [iOS evidence](ios-instant-remix.md) |
| [x] | P26 | PASS | Fix mobile worker stack overflow by allocating the fixed voice pool at construction; retain allocation-free processing and unchanged PCM/events | `394743f` · [iOS evidence](ios-instant-remix.md) |
| [x] | P27 | PASS | Release bundle audit, privacy manifest/notices, policy draft, release checklist and live feasibility protocol prepared; implementation does not close launch gates | [Readiness](release-readiness.md) |
| [x] | P28 | PASS | Bounded RTX 3090 pretrained music trial: ten clips, timings/memory, retrieval and verified rental deletion | `f0e95d0` · [Trial](cloud-music-trial.md) |
| [x] | P29 | PASS | Local selective-voice research: six arrangements, controls/stems, matched review page, six tests and Chromium/WebKit playback | [Evidence](voice-research.md) |
| [x] | P30 | PASS | Strict offline JSON plan replay, explicit deterministic fallback, completion receipts, adversarial tests and actual M5/Linux/WASM comparisons | [Evidence](plan-import.md) |
| [x] | P31 | PASS | Independent voice pitch/duration controls, bounded 1.1 import/export, preserved clean hooks, owner comparisons and fixed 32-bit resampling overflow | [Evidence](voice-transforms.md) |
| [x] | P32 | PASS | Bounded tempo echo with clean-hook clearance, stereo decay, 1.2 plan import/export, private owner comparisons and actual M5/Linux/WASM checks | [Evidence](vocal-echo.md) |
| [x] | P33 | PASS | Hip-hop harmonic/rhythmic seed variety, recurring phrases and developed returns; 64-seed structural audit, four owner comparisons, exact M5/Linux/WASM agreement | [Evidence](hiphop-diversity.md) |
| [x] | P34 | PASS | Shared tempo maps and gain/pan automation; native/import/schema/echo/stem contracts, 40 exact M5/Linux WAVs, four private comparisons | [Evidence](timeline.md) |
| [x] | P35 | PASS | Funk grammar with seed/input variation; CLI/C ABI/schemas/export and web generate/save/play/download; 50 exact M5/Linux WAVs, five WASM styles and four owner comparisons | [Evidence](funk.md) |
| [x] | P36 | PASS | Call-response/hybrid, recent-structure rejection, native/browser contracts and private review; commit `a09220e` | [Evidence](creative-strategies.md) |
| [x] | P37 | PASS | Recorded CC0 guitar, alternating strum/staccato, versioned import/stems and notices; commit `8fbdfbb` | [Evidence](guitar.md) |
| [x] | P38 | PASS | Organ/pad/lead, wider harmony/groove, eight-attempt history checks, 93 exact cross-OS WAVs and 42 old-score replay WAVs | [Evidence](sustained-instruments.md) |
| [x] | P39 | PASS | Bounded opt-in instrument feedback reverb; 91 exact M5/Linux WAVs, native/import/stem tests; commit `ceaf0b9` | [Evidence](feedback-reverb.md) |
| [x] | P40 | PASS | Optional local CPU word-time/crop tools and schema-preserving voice transforms; commit `ceaf0b9`; accuracy/listening remain open | [Evidence](word-timing.md) |
| [x] | P41 | PASS | Preserve licensed evaluation credits and add anonymous listening pages; commit `0a078b3` | [Evidence](licensed-evaluation.md) |
| [x] | P42 | PASS | Accept short energetic transients with bounded context; commit `6912218`; M5/Linux regression checks | [Evidence](licensed-evaluation.md) |
| [x] | P43 | PASS | Licensed 23-source technical cohort, 276 mixes, 69 blank review packets, 92 exact cross-OS WAVs; listener summary tool commit `e798f8b` | [Evidence](licensed-evaluation.md) |
| [x] | P44 | PASS | Preserve healthy mixes when a stored session is malformed; explicit browser selection, fresh artifacts, 56 browser checks and seven exact Firefox/native WAVs | [Evidence](web-recovery.md) |
| [x] | P45 | PASS | Opt-in offline studio with verified bounded caches, safe waiting updates/removal, root/site integration and player cleanup before URL revocation | [Evidence](offline-studio.md) |
| [x] | P46 | PASS | Optional install prompt/guidance, scope-safe manifest and original app icons; 38 offline/manifest checks, 20 Chromium workflow checks and 14 unit tests; physical installation NOT RUN | [Evidence](web-installation.md) |
| [x] | P47 | PASS | Reject constant-offset input without changing accepted music; M5/Linux 13/13, 16 exact before/after and cross-OS renders, 23 frozen source checks, seven exact browser/native renders and 59 browser flow checks | [Evidence](dc-input-validation.md) |
| [x] | P48 | PASS | Reject constant offsets and empty decoded speech in optional research tools; 11 unit tests plus crop integration, 42 unchanged comparison WAVs, six exact event plans and unchanged M5 model estimates; accuracy/listening remain open | [Evidence](research-input-validation.md) |
| [x] | P49 | PASS | Local private account audio: explicit voice-storage consent, verified save/play/seek/download/remove, PostgreSQL quota/crash/retry tests and 20 browser checks; live R2 remains NOT RUN | [Evidence](private-account-audio.md) |
| [x] | P50 | PASS | Local reviewed catalogue and private playlists: explicit public consent, distinct reviewer, privacy/revocation tests, responsive persistent player and two-browser account regressions | [Evidence](reviewed-catalogue.md) |
| [x] | P51 | PASS | Bounded expired-auth cleanup: expiry indexes, target guard, active-account preservation, locked-row/concurrent retry tests and local usage counts | [Evidence](auth-cleanup.md) |
| [x] | P52 | PASS | Recover unavailable playlist slots, keep withdrawn reports out of the actionable queue, reject stale decisions and retain unseen concerns; database/concurrency and two-browser checks | [Evidence](catalogue-withdrawal.md) |
| [x] | P53 | PASS | Local blinded rating form, frozen-packet/hash/scope protection, compatible CSV exports and two-browser checks; original 483 rows remain blank, human listening NOT RUN | [Evidence](listening-review.md) |
| [x] | P54 | PASS | Full-file x/y/z signal measurements, plots, unchanged source hashes and seven CLI/repeatability checks; direct listening NOT RUN | [Evidence](reference-xyz-analysis.md) |
| [x] | P55 | PASS | Two-bar source-derived Call & Response answers, accent response and developed returns; 65 exact cross-OS WAVs, 21 WASM comparisons, old-score replay and four private matched pairs | [Evidence](source-motif.md) |
| [x] | P56 | PASS | Bounded RTX 3090 adapter pilot: corrected decode headroom, five provisional clips, 250 training steps, verified checkpoint, exact base repeat, four changed matched pairs, two-browser playback and rental/key cleanup; musical quality NOT RUN | [Evidence](style-training-retry.md) |
| [x] | P57 | PASS | Local calibrated waveform diagnostics: 40 training-excerpt pairs, internal repetition, same-brief seed comparison, three tests and preserved artifacts; perceptual novelty and musical quality NOT RUN | [Evidence](style-waveform-diagnostics.md) |
| [x] | P58 | PASS | Document revised improviser/DJ-studio direction separately, preserve M0a scope and master, verify existing playable demo and stop later implementation pending review | [Addendum](web-studio-addendum.md) · [Receipt](evidence/web-studio-direction/review.json) |
| [x] | P59 | PASS | Two local DJ decks and real manual mixing, stereo metering, consent/failure handling and disconnected-server playback; 16 unit, 26 DJ browser and 40 voice regression checks | [Evidence](dj-mixer.md) |
| [x] | P60 | PASS | Complete source-contour experiment and cross-platform evidence; record inconclusive owner listening and restore unchanged production engine. Musical benefit not established; candidate not promoted | [Evidence](source-contour.md) |
| [x] | P61 | PASS | Execute bounded Blood Club training, fix checkpoint loader, verify both adapters and 13 WAVs, prepare four matched groups, scan waveform reuse, preserve originals and delete rental/keys; musical-quality gate stays open | [Evidence](blood-training-run.md) |
| [x] | P62 | PASS | Measure adapter effect after gain/DC fitting, merge overlapping detection coverage, audit train/holdout similarity and export four exact reference crops; independent split fails and human-quality gate remains open | [Evidence](style-adapter-effect.md) |
| [x] | P63 | PASS | Fix electrical offset masking source attacks/pauses and inventing noise pitch; validate Mac/Linux/WASM, preserve 65 existing renders and saved-score replay | [Evidence](analysis-offset.md) |
| [x] | P64 | PASS | Prepare controlled phrase-articulation research, verify score isolation and 40 Mac/Linux WAVs, deliver 16 matched private A/B listening files; human benefit and default promotion remain open | [Evidence](phrase-articulation.md) |
| [x] | P65 | PASS | Correct sustained-tone period/key selection; calibrate 180 cases, verify native/WASM output and saved-score compatibility, characterize four changed speech keys | [Evidence](pitch-period.md) |
| [x] | P66 | PASS | Fix recording-offset energy masking vocal pauses; preserve edge selection and 65 existing WAVs, verify Mac/Linux/WASM and saved scores, audit 20 licensed speech sources | [Evidence](chop-offset.md) |
| [x] | P67 | PASS | Bound active vocal processing, preserve all comparison audio and event frames, validate dense/echo schedules and measure actual Mac/Linux offline timing | [Evidence](active-vocals.md) |
| [x] | P68 | PASS | Add reproducible 32-voice native/WASM stress diagnostics, playable output and exact frame/PCM comparison; record timing overruns without closing live gates | [Evidence](live-deadline.md) |
| [x] | P69 | PASS | Run shared engine in actual M5 default-output callback for 60 seconds, retain exact PCM/events, calibrated timing/continuity checks and bounded native result | [Evidence](audio-callback.md) |
| [x] | P70 | PASS | Validate production instrument AudioWorklet in Mac/Linux Chromium and WebKit, retain six exact captures and command-frame evidence without hiding timing-screen failures | [Evidence](worklet-load.md) |
| [x] | P71 | PASS | Reuse identical per-voice interpolation coefficients, validate exact before/after audio on Mac/Linux/WASM, measure note setup and retain failing browser timing screens | [Evidence](interpolation-cache.md) |
| [x] | P72 | PASS | Precompute common cold-note filter coefficients; preserve exact Mac/Linux/WASM audio and retain failing browser timing evidence | [Evidence](interpolation-table.md) |
| [x] | P73 | PASS | Bound manual playback-start failures, verify cancellation and uninterrupted other-deck audio, isolate Linux WebKit restart failures and retain exact PCM/frame evidence | [Evidence](media-restart.md) |
| [x] | P74 | PASS | Repair local-file preload/routing, serialize pitch transitions, gate paused native input, pass four complete browser suites and preserve exact offline audio while retaining failed controls | [Evidence](media-preload.md) |
| [x] | P76 | PASS | Wire existing Neon production database, rehearse/apply migrations and verify browser account/library flow; retain external provider gates | [Evidence](neon-setup.md) |
| [x] | P75 | PASS | Bound browser audio wake-up, protect newer notes from stale failures, verify 44 unchanged WAVs and preserve Linux WebKit failure gates | [Evidence](audio-resume.md) |

## Engineering backlog

These are known gaps or candidate improvements, not promises that every feature
is needed. Prioritize by recorded listening defects and product requirements.

- [ ] **E01 — PARTIAL:** V4 implements three recorded piano dynamics and two
  seeded piano/drum takes from the pinned cleared libraries. Evaluate realism,
  layer transitions and repeated hits. Bass layers and longer acoustic tails
  remain candidates. The new electronic club palette needs listening assessment.
- [ ] **E02 — PARTIAL:** Improve phrase/chop selection if N03/N05 show cut words.
  V3 adds sustained low-energy endings and attack pre-roll. Club v8 extends
  the pause search, deduplicates overlapping candidates and prefers pause-ended crops;
  optional offline word-time estimates/crop proposals are implemented. [Offset-resistant pause detection](chop-offset.md) now retains known endings under constant recording offsets; reliable word boundaries, semantic selection and listening acceptance remain open.
- [ ] **E03 — PARTIAL:** Independent pitch/time DSP, bounded 1.1 plans, cached
  preparation and four owner comparisons implemented. Four-rate technical checks,
  exact M5/Linux PCM, preserved clean hooks and a three-pulse probe pass. Formant
  preservation, diverse transient/word clarity and human acceptance remain open;
  default generated chops still use original speed. [Evidence](voice-transforms.md).
- [ ] **E04 — PARTIAL:** Expand expressive mixing/effects when justified by
  listening. Early reflections, hook/kick ducking and opt-in three-repeat tempo
  echoes and track gain/pan automation exist. Clean-hook clearance, bounded tails,
  exact cross-OS PCM and local comparisons checked. Bounded instrument feedback reverb is now implemented; human acceptance remains open. [Echo evidence](vocal-echo.md);
  [automation evidence](timeline.md).
- [x] **E05 — PASS:** CLI/C ABI exports stage files, preserve existing paths,
  publish a verified completion marker last and support cancellation. Actual
  SIGINT/SIGKILL and collision tests pass. Abrupt kills may leave incomplete
  files/`.partial`; consumers must verify completion. Power-loss durability and
  automatic recovery are not claimed. [Contract](workflow-hardening.md).
- [x] **E06 — PASS:** Native extensible WAV works without repacking; a local
  consented M4A/WAV script converts, renders and builds a listening page. Actual
  owner M4A and integration tests pass. Optional installed FFmpeg is required;
  this is a desktop developer workflow, not the future iPhone UI.
- [ ] **E07 — NOT RUN:** Validate this revision on the original physical Intel
  Linux machine when available. Current cross-OS PASS covers Linux arm64 on M5.
- [ ] **E08 — PARTIAL:** Linux/macOS release/sanitizer matrix, asset/C ABI tests
  and procedural-control comparison are committed and locally verified. Hosted
  execution is **NOT RUN**; no push or runner result is claimed.
- [x] **E09 — PASS:** Measure representative offline time/memory: 11 source/style/
  rate/stem cases × 3 trials, each export verified. [Results](evidence/workflow-hardening/benchmark.json).
  Worst-case/live/iPhone performance remains separately open under I04/L01/L03.

- [x] **E10 — PASS:** Fix solo-export renumbering that changed sample takes/gains.
  Filter compiled events with original IDs, retaining kick ducking. New float
  reconstruction regression and real four-style PCM checks pass; old masters
  remain unchanged, and earlier stems are preserved as historical files.
- [x] **E11 — PASS:** Read bounded `1.0-remix` plans in the offline CLI, verify
  caller/source/permission and native constraints, replay exact events, and record
  explicitly requested deterministic fallback. Five-style round trips, 50 rejected
  candidates and preserved actual owner audio verified. [Evidence](plan-import.md).
- [ ] **E12 — PARTIAL:** Tempo maps and track gain/pan automation implemented,
  with opt-in native/CLI plans and cross-platform tests. Recorded guitar with up/down strums, normal/staccato attacks, two dynamics and
  alternate takes is implemented across plans/stems/web. Organ, dedicated pad/lead
  voices, versioned import and optional stems are now implemented. Their audible
  quality remains unassessed. [Instrument evidence](sustained-instruments.md). Independent pitch/time and
  expanded effects remain under E03/E04. [Timeline evidence](timeline.md).
  Do not call the engine feature-complete.

- [ ] **E13 — PARTIAL:** All six named Stage A rule directions now exist, plus
  club and the baseline. Hip-hop/funk seed variety, standalone call-response and
  hybrid with phrase-boundary rhythm changes are implemented. The local web
  worker rejects exact recent instrumental structures with at most eight candidate
  renders, ignoring instrument swaps as a source of novelty, preserving actual selected seeds and previous saved mixes. Native,
  Linux, browser and input-response checks pass. Reggae/experimental/club now vary
  harmony and groove, with seed-selected later breaks in reggae/experimental; perceived variety, broader
  listening and learned contextual direction remain open. Finite rules can still
  sound similar. [Evidence](creative-strategies.md).

- [x] **E14 — PASS (technical):** [Bounded active vocal processing](active-vocals.md).
  Retire ended vocal triggers instead of scanning the entire history per sample;
  preserve summation order and exact end/start slot reuse. Mac/Linux suites,
  sanitizer, 75 unchanged cross-platform WAVs and 11 WASM comparisons pass.
  Dense/echo imports and allocation-free processing validated; interleaved
  offline dense/echo speedups of 2.16–2.39× M5 and 1.90–2.14× Linux; ordinary
  medians slightly slower, so no general speedup claimed. Physical/live latency and new musical quality
  **NOT RUN**; this does not advance M1 or certify venue performance.

- [x] **E15 — PASS (technical):** [Reuse identical interpolation coefficients](interpolation-cache.md).
  Cache one cutoff per sampled voice; reset all note state and recompute when
  the cutoff changes. Native Mac/Linux 15/15 suites, sanitizer, 756 regression
  cases, exact before/after voice probes, 75 unchanged WAVs per platform,
  11 remix WASM comparisons and four real-time browser captures pass.
  Repeated note-start work is reduced; cold starts and cache misses still compute
  the table. Browser timing screens remain **FAIL** (3–8 ms readings); full live
  qualification **PARTIAL**, physical latency and musical quality **NOT RUN**.

- [x] **E16 — PASS (technical):** [Precomputed common interpolation coefficients](interpolation-table.md).
  Empty-cache notes copy constant data for cutoff 0.94; other cutoffs retain the
  original calculation. Mac/Linux 15/15 suites, sanitizer, exact coefficient/
  waveform/event comparisons, 75 unchanged WAVs per platform, 1,170 WASM note
  cases, 11 remix comparisons and four browser captures pass. Cold-note setup
  improves; total stress throughput is similar. Three browser timing screens
  still **FAIL** (3–10 ms); complete live/production readiness **PARTIAL**,
  physical latency, venue and musical quality **NOT RUN**.

## M1: formal musical-quality evaluation

Prerequisites: a reviewable revision, an eligible consented dataset and real
listeners. Preparation does not pass this milestone. Follow the
[evaluation protocol](evaluation-protocol.md); retain per-style failures.

- [ ] **Q01 — PARTIAL:** Engine/source/binary/preparation/rubric hashes, technical
  rules and seed schedule frozen for the licensed cohort. Actual reviewer
  assignment remains missing. [Cohort](licensed-evaluation.md).
- [ ] **Q02 — PARTIAL:** Twenty public-license speech sources from distinct speaker
  IDs, three public-domain non-speech recordings and one synthetic silence control
  acquired with attribution and hashes. Recorded quiet-input coverage and human
  category verification remain. The owner recording keeps its owner-only scope.
- [x] **Q03 — PASS:** Corrected 23-recorded-source, three-seed technical cohort:
  69/69 exports per style, 276 mix WAVs and 69 blank blinded packets; three expected
  synthetic-silence rejections. Before-fix failures remain in the record. This
  closes technical preparation only. [Evidence](licensed-evaluation.md).
- [ ] **Q04 — NOT RUN:** Run randomized, blinded comparisons with the fixed-loop
  baseline and at least three independent reviewers per eligible block.
- [ ] **Q05 — NOT RUN:** Assess the provisional targets: >=85% technically usable,
  >=90% speech recognition, >=70% enjoyment ratings >=4/5, >=30% share intention,
  audible strategy variety, zero critical glitches and preference over baseline.
- [ ] **Q06 — PARTIAL:** Bounded response validator and per-clip summaries with
  uncertainty, style-specific failures and reviewer-ID coverage implemented.
  A verified local browser questionnaire now exports compatible CSVs without
  modifying frozen packets or supplying answers. [Form evidence](listening-review.md).
  [Workflow](evaluation-batch.md). Real submissions and M1 evidence review
  remain **NOT RUN**; no ratings are generated.

## Later milestones

The master specification places M1–M5 behind evidence gates. Continuing without
per-step pauses does not supply missing listener/device evidence or authorize
paid infrastructure, training on reference tracks, publishing or charging users.

### M2: constrained AI direction — PARTIAL (offline prerequisite only; quality hold remains)

- [ ] **A01 — NOT RUN:** After the quality baseline, review candidate model/code
  licenses and benchmark actual M5 latency, memory, GPU use and CPU fallback in a
  separate environment; keep `~/mlx-env` unchanged.
- [ ] **A02 — PARTIAL:** Typed offline plan ingestion, strict validation and explicit
  deterministic fallback now pass. No model is called; provider integration,
  timeout/cost/retry policy and measured model schema-valid rate remain NOT RUN.
  The importer makes one bounded attempt with zero retries. [Contract](plan-import.md).
- [ ] **A03 — NOT RUN:** Compare model-directed arrangements with the rule engine
  in a blinded trial. Advance only with measured benefit and bounded cost.
- [ ] **A04 — NOT RUN:** Consider learned action ranking only with cleared,
  opt-in data and speaker/phrase/session holdouts. The owner subsequently confirmed
  x/y/z training permission; C07 records the completed research-only adapter
  trial. It does not advance production M1/M2 or establish distribution rights.

### M3: iPhone Instant Remix — PARTIAL

- [x] **I01 — PASS:** Build the SwiftUI consent → record/import → waveform/trim
  → three mixes/club → replay/remix again → save/share flow. No account or cloud.
  [Implementation and tests](ios-instant-remix.md).
- [x] **I02 — PASS:** Existing C ABI runs on a worker with honest indeterminate
  progress, errors/cancellation, hash-verified recovery and scoped local deletion.
  Fix the oversized inline voice pool exposed by the mobile worker stack.
- [ ] **I03 — PARTIAL:** Final simulator consent, denied microphone fallback, playback,
  persistence, sharing/deletion and large-text checks pass. Physical UI automation
  failed to enable twice; owner sees no prompt/switch despite enabled Developer Mode.
  Follow-up Release launch and owner recording/generation/playback pass; three
  styles completed in 1.830 s. Complete interruption, route, headphone/speaker,
  save/share/relaunch and lifecycle validation on hardware.
- [ ] **I04 — PARTIAL:** Six physical iPhone integration tests and three optimized timing/CPU/memory trials pass;
  [current device results](ios-instant-remix.md) distinguish real execution
  from simulator checks. Sustained CPU, memory, battery/thermal and codec assessment remain.

### M4: live improvisation — PARTIAL

- [ ] **L01 — PARTIAL:** [Provisional latency/glitch budgets and measurement protocol](live-research-protocol.md) defined; bounded [native callback](audio-callback.md) and [browser worklet](worklet-load.md) execution measured. Timing-screen failures, physical round-trip and full-session feasibility remain open.
- [x] **L02 — PASS, local implementation:** Explicit opt-in bounded worklet capture, energy endpoint, off-callback resampling/director and bar-boundary responses. Capture pauses during C; one reusable buffer, cancellation/route/interruption cleanup. Browser runtime messaging is not a hard real-time guarantee. [Evidence and limits](duration-and-live-phrases.md).
- [ ] **L03 — PARTIAL:** Synthetic-browser continual cycles, route-change/consent cleanup and unit interruption recovery PASS. Actual feedback isolation, calibrated endpoints, end-to-end latency and sustained physical sessions remain NOT RUN. [Evidence](duration-and-live-phrases.md).

### M5: production and monetization — PARTIAL

- [ ] **R01 — PARTIAL:** Existing instrument provenance, bundled notices, local privacy/deletion controls, manifest and [policy draft](privacy-policy-draft.md) prepared. Public entity/contact/URL, rights review and sharing-policy acceptance remain.
- [ ] **R02 — PARTIAL:** [Release preparation](release-readiness.md) and local app checks exist. Complete device/beta/App Store readiness checks, collect
  opt-in crash/performance evidence and measure replay, save/share and retention.
- [ ] **R03 — NOT RUN:** If paid/cloud generation is pursued, establish explicit
  budgets, timeouts, retries, cost accounting and entitlement limits first.
- [ ] **R04 — NOT RUN:** Review demand and quality evidence, obtain the required
  release authorization, and only then publish or enable monetization.

Still deferred by the master: Android, multiuser sessions, creator marketplace,
manual DAW, personalized generative singing and artist/voice imitation. These
are not silently included in the active backlog.

## Keeping this useful

Update the relevant task whenever code, listening feedback or gate evidence
changes. Keep its ID stable, attach the commit/report, and check it only when
its stated completion criterion is met. Reopen failed or regressed work with
`FAIL` or `PARTIAL` and the concrete observation. Preserve completed history.
New tasks use the matching prefix and next unused number. Update the milestone
table and [progress](progress.md) together; do not invent scores or dates.

- 2026-10-18: Added call-response and hybrid across native/CLI/C ABI/web contracts;
  local recent-composition rejection, 80 exact cross-OS WAVs and seven-style
  browser agreement. [Evidence](creative-strategies.md).

- 2026-10-18: Added recorded CC0 guitar, strum/staccato planning, versioned
  import/export/stems and bundled notices. [Evidence](guitar.md).

- 2026-10-18: Added original organ/pad/lead, richer reggae/experimental/club variation,
  eight-candidate recent-body rejection, complete stems/import/version contracts
  and corrected instrument-bank reports. 93 exact cross-OS WAVs and 42 exact
  old-score replay WAVs; eight matched owner pairs. [Evidence](sustained-instruments.md).

- 2026-10-18: Joined the browser phrase director to prepared A/C playback, with
  confirmed tempo/minor key, shared native/WASM bar timing, capture/import, preview,
  manual mixing and offline generation. Four Mac/Linux/WASM WAVs and event streams
  identical; 34 session checks, 48 DJ regressions, 40 voice regressions, 22 unit
  checks and 15/15 native suites per OS PASS. [Evidence](prepared-session.md).

## R0 — improvisation intelligence foundation (2026-10-20)

R0 stopped for review as requested. The later continuation starts local R1 tooling;
it does not waive the remaining quality, rights or training gates.
[Full report and reproducible evidence](r0-report.md).

- [x] **IR01 — PASS:** 35-technique taxonomy and analyzer/director/shared-engine architecture.
- [x] **IR02 — PASS:** Versioned plan envelope, native validation/replay, inspector/diff, invalid-plan tests.
- [x] **IR03 — PASS:** Fail-closed provenance ledger and five synthetic/original evaluation records; training disabled.
- [x] **IR04 — PASS:** Three structurally distinct plans, actual WAVs/stems/control, exact block-size replay and timing checks.
- [x] **IR05 — PASS:** M5 native 15/15 suites and current-build comparison; R0 11-test suite.
- [ ] **IR06 — PARTIAL:** Current Mac/Linux-VM/Chromium/WebKit three-arrangement plan/event/WAV parity PASS (exact bytes); 15/15 native groups per OS and 11 R0 tests pass. Historical M0 comparison remains FAIL (different arrangements). Physical Intel workstation/iPhone and independent quality study NOT RUN. [Follow-up](r0-validation-followup.md).
- [ ] **IR07 — FAIL:** Owner rejects all four original R0 candidates as awkward/robotic in voice and instruments (one qualitative reviewer; no numeric ratings inferred). Independent human musical-quality/recognition/preferences remain NOT RUN. Separate unchanged-engine natural-voice diagnostic prepared for private audition, quality NOT RUN. [Feedback and diagnosis](r0-validation-followup.md).
- [ ] **IR08 — PARTIAL:** R1 offline capture tooling now implemented under the owner's continuation; expert corpus and live capture remain open. Model training NOT RUN.

## R1 — first-party demonstration workflow (2026-10-20)

- [x] **IR09 — PASS:** Versioned offline edit trace, six native musical action kinds, exclusive private writes and actual native validation before accepting edits.
- [x] **IR10 — PASS:** Rights declarations/evidence hashes, speaker opt-in boundaries, withdrawal/expiry and cross-ledger source/session/speaker/performer/phrase/arrangement split guards.
- [x] **IR11 — PASS:** Six evaluation-only state/action/next-state examples, current-consent revalidation, one playable WAV, exact 512/113-block replay and 304 independently checked instrument events.
- [x] **IR12 — PASS:** 14 new capture tests and 11 unchanged R0 tests on M5. [Report/logs](r1-demonstrations.md).
- [ ] **IR13 — PARTIAL:** Browser instrument actions/dry PCM, source-phrase pairs and post-limiter full-mix WAV capture now implemented. Gain/EQ/effect/reset schedules, observed deck history, source/plan fingerprints and aligned post-fader stems link to the WAV. Plan source hashes are checked; native/dry replay and captured-stem reconstruction pass. Observed-action reconstruction now renders A/B/C/instruments with bounded WAV/MP3/FLAC inputs and clocked sequencer/manual/MIDI traces. Exact historical master replay, verified rights and human supervision alignment remain. [Current evidence](mix-action-replay.md).
- [ ] **IR14 — PARTIAL:** Bounded near-duplicate waveform detection now rejects suspected cross-split reuse at ledger ingestion and export, with calibrated synthetic controls. Permissioned expert demonstrations, verified human review and a diverse stratified corpus remain NOT RUN. [Evidence](r1-capture-completion.md).
- [ ] **IR15 — NOT RUN:** R2 human comparison / R3 training. No training-authorized examples exported, no new model or paid compute; require their gates and authorization.
- [x] **IR16 — PASS:** Opt-in local instrument take, playback/WAV/action download/delete, bounded capture, cancellation on lost focus/audio/engine failure, exact shared-engine replay.
- [x] **IR17 — PASS:** 50 web unit tests; Chromium/WebKit capture flows at desktop/mobile sizes; 47 Chromium DJ regressions; audited offline bundle. Physical MIDI/latency and human quality NOT RUN.
- [x] **IR18 — PASS:** Optional private source/response pairs; four hash-linked downloads, separate consent, stale-result suppression and frozen confirmed musical context. Existing take format and offline exporter unchanged.
- [x] **IR19 — PASS:** 54 web unit tests, seven pairing flow checks each in Chromium/WebKit, 39 Chromium prepared-session regressions and localhost flow; exact response replay and desktop/mobile screenshots. Source decoding parity PARTIAL (max 4 PCM16 units); human quality/training NOT RUN. [Report](r1-phrase-response.md).
- [x] **IR20 — PASS:** Separate opt-in stereo studio mix recording after effects/faders/limiter; bounded 30-second capture, local WAV/receipt/playback/delete, permission/interruption cleanup and unchanged playback routing.
- [x] **IR21 — PASS:** 59 unit tests, six full-mix checks each in Chromium/WebKit, seven existing instrument/pairing checks and 48 DJ regressions including actual disconnected capture; destination/capture PCM exact within each browser; actual 30-second stops and localhost flow. Cross-browser mixer identity PARTIAL; human quality/training NOT RUN. [Report](r1-mix-recording.md).

- [x] **IR22 — PASS:** Private versioned WAV-linked gain/EQ schedules, initial target snapshot, strict validation, 4096-action bound and consent/deletion cleanup; overflow keeps WAV and reports discarded trace.
- [x] **IR23 — PASS:** 63 unit tests, eight capture checks each in Chromium/WebKit and 48 offline-inclusive DJ regressions; exact within-browser capture PCM, scheduled mute verified against WAV, mobile/desktop inspection and served-asset audit. Full replay and R1 remain PARTIAL. [Report](r1-mix-automation.md).

- [x] **IR24 — PASS:** Versioned gain/EQ/effect/reset trace across A/B/C/instruments, backward validation of v1 downloads, frozen requested effect state, shared action cap and fail-closed partial-effect handling while retaining WAV.
- [x] **IR25 — PASS:** 67 unit tests; ten recorder checks each in Chromium/WebKit; 48 offline-inclusive DJ and 39 prepared-session checks; 75 echo positions within one sample frame; exact per-browser capture/destination PCM. Historical/cross-browser PCM identity PARTIAL; model training NOT RUN. [Report](r1-effect-capture.md).

- [x] **IR26 — PASS:** Private versioned source inventory links exact A/B/C/normalized phrase/native bank bytes to a mix WAV, retaining loaded/unloaded history without filenames or inferred rights. Bounded deferred hashing; cancellation, read failure and timeout preserve WAV/control availability.
- [x] **IR27 — PASS:** 73 unit tests; 12 capture checks each in Chromium/WebKit; 48 offline-inclusive DJ and 40 prepared-session checks; exact source hash checks, 42-file public audit and localhost source equality. Initial Chromium timed capture had two clock discontinuities; isolated repeat had zero. Clock/PCM parity and R1 remain PARTIAL; human quality/training NOT RUN. [Report](r1-source-inventory.md).

## Storage maintenance — 2026-10-20

- [x] **ST01 — PASS:** Removed 42 disposable cache directories (2.96 GiB inventoried),
  consolidated 1,557 identical audio files using independent APFS copy-on-write
  copies (8.36 GiB duplicate content), and stopped seven obsolete review servers.
  No audio files deleted; source, worktrees, credentials, databases and environments
  retained. Current studio HTTP 200; fixture, pinned R0 implementation/binary and
  26 export artifacts unchanged. Free disk space approximately 8.8 → 19 GiB.
  [Cleanup receipt](evidence/storage-cleanup/report.json).

- [x] **ST02 — PASS:** Owner-authorized retirement of 6,789 older generated WAVs
  (40.66 GiB logical file data). Kept original inputs, instrument assets, M0
  smoke-test references and current R0 final examples. Project reports ~10 GiB
  (down from ~51 GiB); disk free ~66 GiB. Retained per-file hashes and renamed
  1,202 historical completion records to `.retired-export.json`. Historical
  audition pages may no longer have audio. [Receipt](evidence/storage-cleanup/audio-retirement.json).

**2026-10-23 completion follow-up:** PASS real Pro 1.1 upgrade and production website 35526a0. Maintenance cron first trigger FAIL (launch proxy); exact bypass fixed, 98 tests PASS, hosted rerun pending. iPhone 0.4.0 automated checks PASS but owner rejects basic DJ design; shared professional deck replacement active. Spotify application credentials authenticate (HTTP 200); playlist import remains NOT RUN. [Current report](project-completion-20261023.md#owner-review-and-current-release-follow-up).

**2026-10-23 latest:** PASS actual production retention cron (HTTP 200), 99 site tests, worker image publication and native professional-console landscape fit/archive. iPad/full physical-device and owner visual acceptance remain pending; additional one-song GPU diagnostic requires fresh approval. [Evidence](project-completion-20261023.md#professional-native-dj-console--041-candidate).

**Music DNA mood and tempo choice — November 28 (owner "yes").** Owner: b66e5c24 is more cinematic but ignores the dark, slow feel of "I Will Never Die"; receipt shows the favorite was genre_only (model did not recognize it), so only the "Soundtrack" label reached the engine. Added optional listener Mood/Tempo: narrows the tempo to a third of the genre range, replaces the genre energy word and leads the singer caption; planner told it overrides genre energy. Tests: DNA 27/27, site 254/254. Release and listening: NOT RUN.

**Music DNA mood and tempo released — November 28 (owner "push").** Worker image f0337796 (run 46109647778); site pin 4f5ea709 READY with the Mood and tempo form live; Runpod endpoint switched while idle (version 79, AMPERE_24, 0/0 workers, 900 s); headless capacity/operations/finance on 4f5ea709 with matching hashes, guardian idle/off; `/api/song-jobs` cron 200 on the new deployment. Paid test song and owner listening: NOT RUN.

**Music DNA test song 4aaf108f — November 29.** "I Will Never Die" list without Mood/Tempo set (saved profile has neither), worker f0337796: 338 s execution, ~$0.095; second take ran for the first time and was kept (cinematic score 0.479 → 0.513, 10th of 37; style screen not accepted), 100 BPM. GPU stopped by itself. Mood/Tempo effect still untested; owner listening NOT RUN.

**Music DNA Dark + Slow test song ba3a6a10 — November 29.** Mood=dark, pace=slow reached the worker; 93 BPM (slow range 70–93), caption "Cinematic / epic; 93 BPM; dark, melancholic … minor key, sorrowful restrained". 367 s, ~$0.10; second take kept (0.408 → 0.478). Style screen cinematic 22nd of 37 (swing top), not accepted — screen measures genre, not mood. Owner listening NOT RUN.

**Music DNA instrumental option — November 29 (owner request).** Optional "Instrumental only (no singing)" on the Music DNA form; worker renders with ACE-Step instrumental mode, no singer reference, caption states no vocals; song cards hide lyrics. Owner listening on Dark + Slow ba3a6a10: FAIL ("nowhere near" the shared song). Tests: DNA 28/28, site 254/254. Release NOT RUN.

**Music DNA instrumental option released — November 29 (owner "yes push").** Worker image d707e55f (run 46229048789); site pin 8fd65432 READY with the instrumental checkbox live; Runpod switched while idle (version 80, AMPERE_24, 0/0 workers); headless capacity/operations/finance on 8fd65432 with matching hashes, guardian idle/off; two expected cron 503s from the old deployment during the image/pin gap, then 200 on the new deployment. Instrumental test song and owner listening: NOT RUN.
