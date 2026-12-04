# Service Centre navigation update

The supplied live reference at https://istng.com was inspected: the Solutions dropdown uses a left category selector, an overview image card and a grid of smaller service links. The original ZIP starter contains simple navigation rather than this implementation. The new BusinessNavigation component recreates the observed structure in the retained rental header's second row using navy and electric blue accents.

Six service groups and twenty sub-services cover the supplied client documents. Industries and Resources also have dropdowns. About and Case Studies are absent. Every service group and sub-service has a route; industry detail routes have also been added. Source content stays in src/data/business.ts.

Three illustrative images were generated with the built-in Imagegen tool and saved in public/images. See NAVIGATION-IMAGES.md for paths and exact prompts. They do not represent completed client projects.

Validation: TypeScript passed; all 33 unique navigation destinations returned HTTP 200. Desktop switching, Escape dismissal and industry menu were checked in the browser. Mobile nested expansion and a corporate-support destination were verified at 390px with no document overflow. Screenshot: navigation-preview.jpg.

The npm build wrapper hit the Windows Prisma DLL lock held by the preview. Prisma generation is unnecessary for this change because the schema is unchanged; direct next build is the production check.

Production validation: direct npx next build passed, including TypeScript and generation of 124 pages.

Client update, 26 November 2026: replaced service-group headings with the seven supplied names exactly, separated Printer & Copier Support, added CCTV & Security Solutions and IT Consultancy, and retained existing details under the appropriate groups. Added nine permanent redirects for moved pages. All 36 current navigation destinations return HTTP 200 and all nine legacy redirects pass.

Subservice expansion: Maintenance now has the six proposed entries, Networking eight, and CCTV six with subject-to-confirmation wording on both the overview and every detail page. Technical Support contains the seven requested entries plus the existing Troubleshooting & malware issues service. Relocation moved to Maintenance; old relocation and generic CCTV URLs redirect rather than breaking. Existing route slugs were retained where services were renamed.
