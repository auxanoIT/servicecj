# Pre-launch Lighthouse audit

Production build tested locally on 4 December 2026 with Lighthouse 13.7.0 and default mobile throttling / desktop preset. These are laboratory results, not production field Core Web Vitals.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| home-mobile-final | 82 | 100 | 100 | 100 |
| home-desktop | 100 | 100 | 100 | 100 |
| service-mobile | 91 | 100 | 100 | 100 |
| industry-mobile | 86 | 100 | 100 | 100 |

Initial homepage mobile baseline: 73 / 96 / 100 / 100. Fixed electric-blue text/button contrast, scoped motion mutation tracking to main content, lazy-loaded below-fold product images, and loaded the live chat only when requested. Browser verification confirmed that Chat with us opens the real support widget.

Canonical origin: https://servicecentre.com.ng. Production indexing requires SITE_INDEXABLE=true; development and Vercel previews remain noindex.

Final checks: production build passed; all 41 tests passed; production crawl covered 67 public routes with zero issues and 368 sitemap image entries.

Full local HTML/JSON reports are in the ignored .lighthouse folder. Mobile homepage performance remains below 90; ongoing profiling of hydration and above-fold rendering is recommended.

## Live production verification

Launched https://servicecentre.com.ng on Vercel from GitHub auxanoIT/servicecj main, launch implementation commit 830d6cb. Both apex and www have valid Vercel configuration. Cloudflare website records use the Vercel-provided CNAME 457ce947de71da2a.vercel-dns-016.com with DNS-only mode. www permanently redirects (308) to the apex. Existing MX, SPF, DKIM and verification records were retained.

Live Lighthouse: mobile 83 / 100 / 100 / 100; desktop 99 / 100 / 100 / 100 (performance / accessibility / best practices / SEO). Mobile LCP 2.2s, TBT 560ms, CLS 0. Desktop LCP 0.5s, TBT 80ms, CLS 0. Lab scores vary by run and machine.

Live production crawl: 67 public pages, zero issues; XML image namespace present, 368 image entries. HTTPS homepage returns 200, canonical uses the apex, robots allows public indexing and excludes private routes. Invalid contact payload returns 400; unauthenticated admin API returns 401; /studio returns 200. Credentialed Sanity CORS origins added for both production HTTPS domains following explicit user approval. No real enquiries or email messages were sent during verification.
