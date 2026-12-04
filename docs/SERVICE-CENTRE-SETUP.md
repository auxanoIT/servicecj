# Service Centre NG working base

This is a complete local clone of auxanoIT/rentalshop, including Git history, storefront, cart/checkout, admin, Prisma schemas, email templates, Sanity schemas and documentation. Upstream origin remains GitHub; nothing has been pushed.

The rental storefront and main header are retained. A second desktop navigation row adds the business template's Services, Industries, Insights and Contact entries; the same entries are included in the mobile menu. About Us and Case Studies are omitted. New service and industry destinations use the rental project's existing design tokens. Insights links to its existing guides until approved articles are supplied.

This pass establishes the requested rental base, not a completed Service Centre rebrand. Existing ITShop catalogue, branding, prices and contact content remain upstream reference content. Do not publish it as Service Centre until that content and integrations have been reviewed. The embedded ITShop Tawk account was disconnected, and preview noindex added. No secrets or live environment file were copied.

Run npm ci, npm run db:generate and npm run dev. See README.md and docs/PROJECT_DOCUMENTATION.md for database and integration setup. Use separate Service Centre database, storage, payment and email credentials. The earlier build and source documents remain in sibling folders.

Validation: npm ci completed (1,356 packages); Prisma client generation passed; npm run typecheck passed; git diff --check passed. Local server started on port 3001. Initial homepage cold compilation exceeded the 60-second HTTP check; browser appearance is not yet verified.
Services, Industries and Insights routes subsequently returned HTTP 200.
