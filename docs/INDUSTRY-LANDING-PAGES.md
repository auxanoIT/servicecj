# Industry landing pages

All seven `/industries/[industry]` routes render `src/components/site/industry-landing-page.tsx`.

Edit `src/data/industry-landings.ts` to change an industry's headline, challenges, solutions, scenarios, enquiry questions, steps, planned guides, FAQs and closing call to action. The business FAQs and existing business enquiry content remain in `src/data/business-industry.ts` and are imported into that configuration.

The approved business hero keeps its original desktop/mobile images. Each other industry has a new generated equipment photograph with responsive image sizes and a mobile layout that preserves the full image. Existing audience-specific lifestyle images are reused in the solution and scenario sections where they fit the subject. Generation mode, exact prompts, original sources and final WebP paths are recorded in `INDUSTRY-LANDING-IMAGES.json`. Equipment illustrations are conceptual, not stock or availability claims.

Scenario cards preselect a valid `need` in the shared enquiry. The industry title and all selected answers are included in the existing review/contact submission workflow. Nothing is submitted by clicking a card.

Related articles use `getIndustryArticles(industry)` and the existing published-only Sanity query. In Sanity, publish a `guideArticle`, add the matching industry tag, excerpt, body and publication date; optionally add a cover image with alt text. The three newest matching articles replace the non-clickable planned-guide previews. An article can have multiple industry tags. Sanity project/dataset configuration is still required for live content; cache refresh uses the existing five-minute revalidation or the configured Sanity webhook.

Metadata uses the industry's description, canonical route and equipment image. The page includes breadcrumb and FAQ JSON-LD matching visible copy. Structured data does not guarantee a search result feature.

Validation: `npm run typecheck` and `npx tsx --test src/data/industry-landings.test.ts src/data/industries.test.ts src/data/service-overviews.test.ts src/data/quote-guide.test.ts src/lib/sanity/industry-articles.test.ts`.
