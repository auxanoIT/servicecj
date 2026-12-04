# Service Centre NG — Sanity setup

Project: `wuqkv16r` (Service Centre NG). Dataset: `production` (public published content). This is a new project, not the ITShop/rental project. No documents in the rental or other existing projects were deleted or migrated.

The local website reads published content using the public project ID and dataset in `.env.local`. No read token is needed for this public dataset. Editorial authentication remains with Sanity. A separate, ignored CLI session lives at `.sanity/service-centre-cli.json`, keeping the machine's previous Sanity CLI login unchanged. Never commit that file or copy its contents into website code.

## Studio sections

- Blog & Knowledge Hub: all articles, topic clusters, pillar guides, supporting articles, review queue, articles by cluster, authors.
- Articles by service: the seven current Service Centre service groups.
- Articles by industry: all seven current audience pages.
- Service FAQs, client testimonials, downloadable resources, policies, and additional landing-page content.

The seven service clusters contain 28 unpublished article briefs: one pillar and three supporting articles in each. Briefs intentionally have no public body, excerpt or publication date. The author and nine business FAQs are seeded separately. `scripts/seed-service-centre-sanity.ts` is guarded to this project/dataset, uses create-if-missing, and never deletes content or overwrites editor changes.

## Writing and publishing

1. Open a draft from **Articles by cluster**, or create an article within a service/industry list to prefill its tags.
2. In **Content**, write the excerpt and full body. Add a relevant cover image and accurate alt text where useful.
3. In **Cluster & audience**, set pillar/supporting role, topic cluster, related services and relevant industries. For a supporting article, choose its parent pillar when available. Avoid selecting unrelated audiences just for exposure.
4. In **Search & answers**, provide the main keyword, an optional direct short answer, SEO title/description and useful FAQs. Check facts and avoid invented claims.
5. In **Publishing**, complete author information, factual review and publication date. Editorial status is a planning label; Sanity's Publish action is what makes content live.

Articles must be published, have a title, slug, excerpt, body and a publication date that has arrived before the public article query will render them. Draft and future articles are hidden. No-index articles can be viewed at their URL but are excluded from listings/sitemaps. Empty topic pages are no-index until an article is published.

The website shows topic hubs at `/resources/insights/[cluster]` and articles at `/guides/[slug]`. Article pages show the short answer, article body, FAQs, same-cluster reading, services and industry links. Industry pages automatically receive the latest three matching published guides. Industry tags control placement; cluster membership controls related reading. Pillar guides and supporting articles share the hub, with pillar guides presented first.

## Content management boundaries

This config manages blog articles, topic taxonomy, authors, downloadable resources and the existing FAQ/policy/landing-content document types. It is not a page builder for the homepage or service/industry layout. Those layouts and their current copy remain in source code; copying an FAQ into Studio does not change hardcoded page copy automatically. No unverified policies, testimonials or downloadable PDFs were published.

## Refresh and deployment

Blog, cluster and industry queries use five-minute revalidation. A production webhook is optional; the existing `/api/revalidate/sanity` endpoint uses `SANITY_REVALIDATE_SECRET`. Configure it only after the public website URL is deployed. Do not point Sanity's cloud webhook at localhost. A valid publish appears automatically after cache refresh without a website rebuild.

Local embedded Studio: `http://localhost:3100/studio`. The exact localhost origin is allowed with credentials; no wildcard origins were added. The default standalone development origin is `http://localhost:3333`.

Verified in the signed-in Carecentre Chrome profile: Studio loads, the seeded draft list opens, the article editor exposes its four field groups, and the pillar draft has the correct cluster and service selected. Publish is disabled for incomplete briefs. The schema extracts successfully, TypeScript checks pass, and all 24 relevant regression tests pass. A separately hosted Studio has not been deployed.

For a standalone hosted Studio build, set `SANITY_STUDIO_BASEPATH=/`; embedded Next.js uses `/studio` by default. Website hosting and Studio hosting are separate.

Schema changes: `npm run typecheck`; `sanity schema extract --path .sanity/schema.json`; GROQ regressions: `npx tsx --test src/lib/sanity/blog.test.ts src/lib/sanity/industry-articles.test.ts`. For CLI editing commands use the isolated `SANITY_CLI_CONFIG_PATH` above.
