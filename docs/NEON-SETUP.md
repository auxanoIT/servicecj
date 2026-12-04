# Service Centre Neon setup

Configured 26 November 2026.

- Project: service-centre-ng (muddy-firefly-14918950)
- Database: service_centre_ng
- Branch: production (br-small-unit-bjnzguzj)
- Region: AWS Europe West 2 London
- PostgreSQL: 17
- Plan: Free
- Optional Neon services: not enabled

Local .env contains the pooled DATABASE_URL, direct DIRECT_URL and independent random session/identity signing secrets. It is excluded by Git. No rental Service Centre NG connection or data was reused.

All seven migrations applied successfully. node scripts-verify-neon.mjs verified the target database, migration count and enquiry write/read inside a rolled-back transaction. Final counts were zero admins, products and enquiries. No email or other external notification was sent.

Admin credentials and real product/category setup are still pending. The original prisma seed was not run because it imports rental sample products and can create a default admin. Do not run it blindly. R2, Resend and Sanity still need their own separate setup when those features are required.

Dashboard: https://console.neon.tech/app/projects/muddy-firefly-14918950

Admin provisioned: info@servicecentre.com.ng, active SUPER_ADMIN. Generated password saved as ADMIN_SEED_PASSWORD in gitignored .env. Correct password validated and incorrect password rejected. Local preview now uses port 3100.
