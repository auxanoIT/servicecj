# Service Centre NG — search audit

Audit date: 4 December 2026. Scope: the latest local source, public assets, production build and a temporary production preview. No website deployment, external account deletion or database migration was performed.

## Results

| Check | Result |
| --- | --- |
| Previous branding in the working source and filenames | No matches after cleanup |
| Public routes crawled | 67 |
| Crawl issues | 0 |
| Current canonical pages in the sitemap | 62 |
| Image entries in the generated sitemap | 368; XML parsed successfully |
| Automated regression tests | 41 passing |
| Production build | Passed |
| Public raster/SVG assets | 167 |
| Public image payload before / after | About 55.01 MB / 8.53 MB |
| Heavy assets optimised | 57; about 49.72 MB reduced to 3.43 MB |
| Public images larger than 100 KB | None |

The route count includes six topic destinations; five were empty, intentionally no-index and excluded from the final sitemap. A newly published guide and its populated topic hub entered the sitemap automatically during the audit. Counts reflect the final content snapshot, not a fixed article limit.

## Changes applied

- Removed obsolete reference source, previous logos, an old search export and three unused banners with embedded previous-brand wording. Updated remaining defaults, email templates, metadata helpers and internal storage/session identifiers. Existing admin sessions may require a fresh sign-in because their cookie name changed. Other projects and historical Git objects were not modified.
- Standardised production canonicals on `https://servicecentre.com.ng`, independent of localhost or preview base URLs. Added concise, distinct service and industry search titles, social image alt text and production search preview directives.
- Kept admin and Studio no-index. Robots excludes private/operational endpoints after launch. Local development and hosting previews remain non-indexable, even if an indexing flag is accidentally supplied to a preview.
- Added global business/website identity with the supplied address, phone and email. Added service structured data to overview and child pages, matching FAQ structured data to visible service/home questions, and missing breadcrumbs. No opening hours, ratings, prices, guarantees or qualifications were invented.
- Retained direct answers, article short-answer fields, visible FAQs, table-of-contents navigation, related reading and service/industry links. Draft, empty and future-dated articles remain hidden; intentional no-index articles stay out of public article listings and sitemaps.
- Added image sitemap entries for current page imagery, published article covers and body images, and populated topic pages. XML includes the image namespace and escapes CDN query separators correctly. Duplicate image references are removed per page, and non-approved external image hosts are ignored.
- Changed heavy photo PNG/JPEG files to compressed WebP and updated consuming code. Optimised existing heavy WebPs. Kept PNG for application icons and brand/share-image compatibility, reduced those sizes, preserved transparency and corrected manifest dimensions. Sanity image URLs now request bounded-size WebP output rather than full-resolution originals.

## Evidence and repeatable checks

- `docs/SEO-CRAWL.json`: actual production-preview HTTP statuses, titles, descriptions, canonicals, robots directives, H1 counts, structured-data parsing, internal links and local image checks.
- `docs/IMAGE-OPTIMISATION-AUDIT.json`: before/after bytes and converted asset paths. Three subsequently removed retired banners are included in this historical optimisation log but are not served.
- `src/lib/search-seo.test.ts`: canonical route coverage, real Next sitemap XML serialization, image paths, launch/preview behaviour, title uniqueness and published article image queries.
- `npm run build`, `npm run typecheck`; all `src/**/*.test.ts` tests.
- `npx tsx scripts/audit-search-pages.ts --base=http://127.0.0.1:3217` against a running production preview; the audit writes the crawl report. Use any available local preview port.

## Production launch requirement

Set `SITE_INDEXABLE=true` in the **production hosting environment before building/deploying** when the site is approved for launch. The audit deliberately preserved the current prelaunch no-index state; it did not silently make local or staging pages searchable. Production has to be rebuilt after this flag changes because some metadata and robots output is generated at build time. Hosting previews remain blocked.

After the public domain serves the approved build, submit `https://servicecentre.com.ng/sitemap.xml` in the domain's Search Console property. CDN-hosted images may require verification of the CDN source as appropriate. Live indexing, external redirect/DNS configuration, Search Console coverage and real-user Core Web Vitals cannot be established by a local code audit. No ranking, rich-result or AI-answer inclusion is guaranteed.

## Reference guidance

- [Google image sitemap format](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps)
- [Google AI features and website guidance](https://developers.google.com/search/docs/appearance/ai-features)
- [Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

Answer visibility is supported by useful, crawlable content and accurate structured data; there is no special required AI schema. FAQ markup here describes visible content and is not presented as a promise of FAQ rich results.
