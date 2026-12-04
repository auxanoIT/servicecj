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
