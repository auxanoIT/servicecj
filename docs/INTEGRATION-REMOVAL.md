# Service Centre integration changes

Removed online payment initiation/webhook routes and service, external identity lookup, scheduled rental-reminder route/service/email helper and cron schedule, remote stock-photo URLs and host configuration. No dedicated npm packages existed for these integrations; calls used native fetch.

Checkout submits bank-transfer/manual-review requests and goes to tracking after confirmed order creation. It never claims payment success. Existing admin payment records and manual identity/document review remain. IDENTITY_HASH_SECRET replaces the provider-specific secret name.

The original initial database migration is retained as history. A new migration removes the obsolete payment-provider enum value, and intentionally fails rather than reclassifying legacy payment records if run on an existing rental database. No migration has been applied to any database. Service Centre must use a new empty database.

Create a separate Neon project under your existing account. Neon supplies PostgreSQL; no second PostgreSQL account is required. Set the pooled URL as DATABASE_URL and the direct URL as DIRECT_URL in a gitignored environment file before database setup. Never reuse rental Service Centre NG connection strings. Database-dependent workflows require that connection; frontend work can continue before it is supplied.

Validation: Prisma client generation, TypeScript check and full production build passed. Checkout schema smoke check confirmed manual payment default and rejection of the removed provider. Active source/config search found no references to the four removed integrations. Database migration and live checkout remain untested until the separate database is connected.
