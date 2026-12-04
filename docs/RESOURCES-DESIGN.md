# Resources design

`/resources` is the main resource hub, rendered by `resources-hub.tsx` and its CSS module. Three destination cards open Insights, the computer-buying collection and FAQs. The topic shortcuts share the enabled topic list. Recent guides are the three latest published articles from the same Sanity library query, with an honest empty state before publication. Images reuse existing project assets.

The hub search submits a GET request to `/resources/insights?q=...`. The Insights page validates and bounds the query, then initializes its working search with that text. The desktop Resources menu introduction and mobile All resources link lead to this hub. The hub is included in the sitemap.

The resource library (`/resources/insights`), enabled topic collection routes, Sanity article pages (`/guides/[slug]`) and `/faq` share `src/components/site/resources.module.css`. Existing site navigation and footer are retained. The Equipment guides navigation entry now opens the Buying Laptops & Desktops collection. `/guides` remains a redirect to Insights.

The `it-equipment-maintenance` topic page has been removed. `src/data/resource-topic-visibility.ts` controls exclusion from topic navigation, route access, article breadcrumbs and the sitemap, including when that collection remains in Sanity. Individual articles and the maintenance service overview are unaffected.

The library fetches published, dated, indexable articles with a body using `getResourceArticles()`. There is no twelve-article cap. Search matches all query words against title/excerpt, and topic filters match the assigned collection or relevant service tags. Six additional cards are revealed per Load More action. A pillar guide is preferred for the feature; otherwise the newest matching article is featured. The feature is excluded from the card grid.

Article titles, copy, covers, authors, dates, body, quick answers, FAQs, service/industry associations and related articles come from Sanity. No mockup sample articles are published or shown as real content. Missing cover images receive a neutral book icon. Empty collections remain useful enquiry pages and are marked noindex. New articles use the existing five-minute Sanity cache revalidation or configured webhook.

The FAQ page searches and groups all existing Service Centre FAQs. Search matches question and answer text. Article contents navigation is generated from actual H2 body blocks, with unique matching anchors even when headings repeat. The sidebar becomes a normal in-page contents panel on mobile.

The editorial hero is generated with built-in image_gen, optimized as `public/images/resources/insights-desk-v1.webp`. Its exact prompt and source path are in `RESOURCES-HERO.json`.
