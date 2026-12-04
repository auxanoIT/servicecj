# Service Centre NG working base

This is a complete local clone of auxanoIT/service-centre-ng, including Git history, storefront, cart/checkout, admin, Prisma schemas, email templates, Sanity schemas and documentation. Upstream origin remains GitHub; nothing has been pushed.

The current website uses Service Centre branding, seven service overview pages, their subservices, seven industry pages, a resource library and the Sanity blog. The shared navigation supports desktop and mobile. About Us and Case Studies remain omitted. Previous reference routes and branding assets have been removed from this project.

This pass establishes the requested rental base, not a completed Service Centre rebrand. Existing Service Centre NG catalogue, branding, prices and contact content remain upstream reference content. Do not publish it as Service Centre until that content and integrations have been reviewed. The embedded Service Centre NG Tawk account was disconnected, and preview noindex added. No secrets or live environment file were copied.

Run npm ci, npm run db:generate and npm run dev. See README.md and docs/PROJECT_DOCUMENTATION.md for database and integration setup. Use separate Service Centre database, storage, payment and email credentials. The earlier build and source documents remain in sibling folders.

Validation: npm ci completed (1,356 packages); Prisma client generation passed; npm run typecheck passed; git diff --check passed. Local server started on port 3001. Initial homepage cold compilation exceeded the 60-second HTTP check; browser appearance is not yet verified.
Services, Industries and Insights routes subsequently returned HTTP 200.
