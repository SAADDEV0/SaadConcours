# Ezoic plan: at least 200 DH a month without losing speed or Google rankings

Written 19 Dec 2026. Owner: Saad. Status: **Incubator review pending** (all 3 steps done 19 Dec, answer within 2 weeks by email). Pilot live on 2 modules, ads only after approval. Baseline started 19 Dec.

## 1. Goal and numbers

| | |
|---|---|
| Target | **≥ 200 DH/month** (≈ $20) from Ezoic, from month 2 onwards |
| Hard limits | Google rankings, page speed and cahier sales must not drop (§6 stop-loss) |
| Traffic (GA4, 21 Nov → 18 Dec 2026) | 45,936 page views (≈ 49k/month), 7,341 users, ≈ 13,500 visits, 3.4 pages/visit, 5 min 25 s engagement |
| Countries | Morocco 82 %, France 2.6 %, Algeria + Tunisia ≈ 2.5 % |
| Views that will carry ads | ≈ 36k/month: course chapters, droit chapters, blog articles. Hub pages (`/cours`, `/droit`, `/`, `/recherche`) are 21 % of views and get **no ads** |
| What 200 DH needs | ≈ **$0.55 per 1,000 ad-page views**, or ≈ $1.5 per 1,000 visits. Realistic for Moroccan traffic, but not guaranteed |
| Expected | ≈ 280–1,000 DH in a normal month, more in January and June. Less if Google refuses the domain for AdX inside Ezoic |

## 2. Main choices (and why)

1. **JavaScript integration (Ezoic "standalone"), not nameservers or the Cloudflare integration.**
   The site is static assets plus two Workers (`wrangler.jsonc`, `wrangler.next.jsonc`). Sending all traffic
   through Ezoic's proxy would add a hop to every request and could break the Worker routing, `_headers`
   and `_redirects`. With the JS integration the site stays exactly as it is, and Ezoic only fills
   placeholders we choose.
2. **Reuse the existing ad system.** `app/_shared/adPlacements.js` (one list of placements, reserved
   heights, max 3 per page), `app/_shared/AdSlot.js`, the settings in `public/data/settings.json`, and the
   console at `/admin/monetisation` (recipe X3 in `recettes/site.md`). Add a provider switch,
   not a second system.
3. **Ads only where they cost nothing.** Course and droit chapters and blog articles. Never on the shop,
   concours pages (cahier funnel), the home page, hub/list pages, search, quizzes/evaluation, admin, or at
   first `/bac` (some readers are under 18).
4. **Ezoic Leap off, Humix video off, interstitials/vignettes off, no auto-inserted placements.**
   Those are the features that slow pages down or that Google punishes on mobile.
5. **Pilot on half the course modules first** (test vs. control), then expand. Never switch the whole site at once.

## 3. What only Saad can do (Claude must not)

- Create the Ezoic account, add `saadconcours.space`, choose **JavaScript integration**, accept the terms.
- Enter payment details (Payoneer recommended from Morocco; $20 minimum payout).
- Accept the Google invitation (MCM / Ad Manager) that Ezoic sends after approval, in the Google account that owns AdSense (`/u/3/`).
- In the Ezoic dashboard: turn off Leap, Humix, vignette/interstitial and side rail ads, and turn off "auto
  placeholders". Claude can guide this screen by screen, but Saad clicks.
- Give Claude the Ezoic site ID (for the ads.txt redirect) and the placeholder numbers Ezoic creates.

## 4. Build (Claude, in the repo, behind a switch that stays OFF)

1. **Settings** (`public/data/settings.json` + `/admin/monetisation`):
   - `adsProvider`: `"adsense" | "ezoic" | "none"`, as a **kill switch** in the console (a change still needs a rebuild/deploy)
   - per placement: `ezoic…Enabled` + `ezoic…Placeholder` (the number Ezoic gives, e.g. 101)
   - `ezoicPilotModules`: list of module ids that get ads during the pilot
2. **`EzoicSlot`** (new, in `app/_shared/`), driven by the same `AD_PLACEMENTS` list:
   - `<div id="ezoic-pub-ad-placeholder-NNN">` inside the existing `.ad-slot` box, which **reserves its height** (CLS = 0)
   - collapses if nothing fills, like AdSense `unfilled`
   - Next.js client navigation: call `ezstandalone.showAds(ids)` when slots mount and destroy the placeholders on unmount; test that no ad stays stuck from the previous page
   - never inside the Cours / Exercices / Résumé / QCM tabs (hidden tabs = wasted, unviewable ads)
3. **Loader**, in `app/layout.js` next to the AdSense script:
   - Ezoic's consent scripts (Gatekeeper CMP) + `sa.min.js` load **only on pages that render at least one Ezoic slot**, never site-wide
   - loaded `afterInteractive` / deferred, never render-blocking. Ezoic's docs ask for the CMP early in `<head>`: try deferred first, check that ads still fill, and only move it up if Ezoic requires it, re-measuring after
   - when `adsProvider = "ezoic"`, do **not** also load `adsbygoogle.js` (today it loads on every page even though every AdSense slot is off; keep the `google-adsense-account` meta)
4. **Placements to use** (maximum 3 per page, including the anchor):
   - `cours_chapitre` (under the tabs, existing), plus a new **in-content** slot after the 2nd section of long chapters (only if the chapter is longer than ~1,500 words)
   - droit chapters: same two
   - `article_bottom` on blog articles (existing)
   - **one mobile bottom anchor** (Ezoic setting), with a close button. Test it in the pilot; turn it off if engagement drops
5. **ads.txt**: 301 `/ads.txt` to Ezoic's ads.txt manager (`public/_redirects`). Check the Google `pub-5993944156610700` line is still in it.
6. **Privacy page**: add Ezoic's privacy-policy embed to `app/confidentialite/page.js`. That file already has uncommitted changes that are not part of this work: read them, don't overwrite them, and ask Saad before committing them.
7. Checks before commit: `impact` skill on `layout.js` / `AdSlot.js` / `adPlacements.js`, `npm run check`, then `node .claude/skills/carte-du-site/scan.mjs --check` (living map) and update `CARTE_DU_SITE.md` + recipe X3 if a placement or setting is added.

## 5. Measure before, during, after

**Baseline (before any Ezoic code is live):**
- **Real-user speed:** add the `web-vitals` library (≈ 2 KB) sending LCP, INP and CLS to GA4, at least 7 days before the pilot. Search Console has no Core Web Vitals data for this site (too little traffic), so this is the only real-user signal.
- **Lab speed:** PageSpeed Insights, mobile, on 6 URLs (2 test chapters, 2 control chapters, 1 droit chapter, 1 article). Save the numbers in §8.
- **Rankings:** Search Console clicks, impressions and average position for the test modules and the control modules (last 28 days).
- **Engagement:** GA4 engagement time and pages per visit for test vs control.
- **Sales:** cahier sales per week in EnvoiPdf.

**Pilot (≈ 14 days):** ads only on `ezoicPilotModules` (half the FSJES modules, alternating; droit and blog wait). Compare test vs control every few days.

**Expand:** if every stop-loss line in §6 is green, extend to all course and droit chapters + blog articles. Aim to be live before the January S1/S3/S5 exam peak; if the pilot is not green in time, stay on the pilot rather than rush.

## 6. Stop-loss: remove or reduce ads if any of these happens

| Signal | Red line | Action |
|---|---|---|
| Mobile LCP (real users, p75) | > 2.5 s, or + 0.3 s vs baseline | remove the in-content slot, re-test |
| INP (p75) | > 200 ms | remove the anchor, check Ezoic scripts |
| CLS (p75) | > 0.1 | fix reserved heights before anything else |
| Search Console clicks, test vs control modules | test 10 % worse than control over 14 days | pause the pilot, investigate |
| Average position, test pages | worse by > 1 place vs control | pause |
| GA4 engagement time on ad pages | − 15 % vs control | remove one slot |
| Cahier sales (EnvoiPdf) | clear drop for 2 weeks with stable traffic | move ads further from cahier cards or remove |

Kill switch: `adsProvider = "none"` in `/admin/monetisation`, then deploy.

## 7. If Ezoic pays less than 200 DH after 30 days (in this order, one at a time, re-measure each)

1. Check the Google MCM/AdX approval went through (without it, only the lower-paying networks bid).
2. Turn on the mobile anchor if it was off.
3. Add the in-content slot to more long chapters.
4. Add droit chapters / blog articles if they were not yet in.
5. Never: interstitials, vignettes, auto-play video, ads above the H1, more than 3 per page, ads on the shop or concours pages, popup networks (Adsterra, Monetag…).

If it still pays under ~150 DH after 60 days, remove Ezoic: the speed and ranking risk is not worth it. A direct sponsor would pay more.

## 8. Log

| Date | What | Numbers |
|---|---|---|
| 2026-12-19 | Plan written | GA4 28 d: 45,936 views, 7,341 users, 82 % Morocco |
| 2026-12-19 | Ezoic dashboard checked (account saadconcours.space@gmail.com) | **Site refused at sign-up**: Ezoic now needs 250,000 active users/month (we have ≈ 7,300). Only route left: Ezoic Incubator (≈ 10–20 sites accepted per month, review up to 2 weeks, needs the site connected first). Not applied yet; step 3 code on hold |
| 2026-12-19 | Incubator flow opened | Asks: step 1 name + new password (Saad), step 2 « Apply to Google Ad Manager » (Google sign-in, Saad), step 3 site integration (Claude, code) |
| 2026-12-19 | Incubator step 1 done (Saad). Domain ownership verified by DNS: TXT `ezoic-domain-verification=…` on `@` in Cloudflare (keep it; SPF untouched). Next: step 2 questions (Ad Manager account? active AdSense?) + Google connect (Saad) | — |
| 2026-12-19 | Step 2 answered: no Ad Manager, no active AdSense → Google invitation to saadconcours.space@gmail.com. Ezoic shows « Ad Manager account: not-added » and « Ad Manager domain: waiting on Google review, up to 2 weeks ». Next: accept the Google Ad Manager email, then « Recheck Google status »; step 3 (site integration) unlocks after | — |
| 2026-12-19 | Step 2 « Apply to Google Ad Manager » = Complete. Step 3 = JavaScript integration (Ezoic « Check connection » needs the scripts live). Placeholders page stays blank until connected | — |
| 2026-12-19 | **Phase 1 code built, switch OFF** (`adsProvider` absent = AdSense, live site unchanged): `EzoicSlot.js` (loader only on pages with an Ezoic slot, after hydration; CMP → sa.min.js in order; interstitial/vignette/video/side rails off in code), `droit_chapitre` placement, `ezoicPilotModules`, console tab Monétisation › Ezoic, privacy section + embed (only when Ezoic), `/ads.txt` redirect prepared but commented (Ezoic's file is 404 until connected). Local test with Ezoic on for `maths_cours`: scripts on that page only, none on probas / home / concours, no adsbygoogle.js, 1 slot under the tabs, mobile reserve 302 px, **CLS 0**; Ezoic answers « Monetization not allowed for site » (expected before approval) | — |
| 2026-12-19 | In-content slot (§4.4) **not built**: the chapter text lives inside the Cours tab, and the hard rule is never inside the tabs. Pilot = `cours_chapitre` + mobile anchor (2 ads/page) | — |
| 2026-12-19 | **Deployed** `3c352a8`: adsProvider = ezoic, pilot `maths_cours, comptagen1_cours`, placeholder **101 provisional** (real number to set once Ezoic opens Placeholders). Live check: maths chapter has the slot + Ezoic scripts, no adsbygoogle.js; probas and home have no Ezoic; page still static (no x-opennext). Ezoic setup now « **Pending, no action required** »: Incubator review, up to 2 weeks, result by email | — |
| 2026-12-19 | Real-user speed: `app/_shared/WebVitals.js` (Next's built-in `useReportWebVitals`, no new dependency) sends GA4 events `LCP` / `INP` / `CLS` (`value` in ms, CLS × 1000; `metric_rating`). Live after next deploy; read after 7 days | — |
| 2026-12-19 | **Lab baseline, PageSpeed Insights mobile** (pagespeed.web.dev, before any Ezoic code). Pilot split proposed: test = maths, comptagen1; control = probas, micro | see table below |
| 2026-12-23 | **Incubator refused the site** (told by Saad, reason not given); a refused site cannot reapply. `adsProvider` set back to `adsense`: no Ezoic script, slot or privacy section left on the site. Ezoic code kept, inactive | — |

**PSI mobile baseline, 19 Dec 2026** (score · LCP · TBT · CLS · Speed Index). All pages: FCP 1.2 s.

| Page | Group | Score | LCP | TBT | CLS | SI |
|---|---|---|---|---|---|---|
| `/cours/maths_cours/les-suites-numeriques` | test | 87 | 1.2 s | 490 ms | 0.001 | 2.3 s |
| `/cours/comptagen1_cours/le-patrimoine-et-le-bilan` | test | 92 | 1.2 s | 330 ms | 0 | 2.8 s |
| `/cours/probas_cours/l-analyse-combinatoire` | control | 97 | 1.2 s | 180 ms | 0 | 2.2 s |
| `/cours/micro_cours/l-equilibre-du-marche-les-elasticites-et-l-intervention-de-l-etat` | control | 84 | 1.2 s | 620 ms | 0 | 2.4 s |
| `/droit/introduction-etude-droit-musulman-s1/le-coran-premiere-source-du-droit-musulman` | droit | 99 | 1.2 s | 120 ms | 0.001 | 2.1 s |
| `/blog/les_matieres_a_preparer_pour_le_master_gfcf` | blog | 89 | 1.2 s | 420 ms | 0.001 | 2.8 s |

Note: LCP and CLS are already excellent; TBT (120–620 ms, a lab proxy for INP) is the weak spot,
so INP is the metric to watch first once ads load. One PSI run per page: lab numbers vary ±5 points,
compare medians of 3 runs when re-measuring.
