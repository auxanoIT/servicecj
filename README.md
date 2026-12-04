# Service Centre NG Limited

Computer sales, repairs and IT services website for Service Centre NG Limited.

## Run locally

Install dependencies with npm install, then run npm run dev -- --port 3100.
Use npm run typecheck and npm run build for validation.

## Enquiries

The contact form, guided questionnaires and computer quote form submit to /api/contact. Requests are stored in Neon/PostgreSQL and visible at /admin/enquiries. Resend sends a team notification and a customer acknowledgement with all submitted enquiry details and a short SC reference. Customer replies go to info@servicecentre.com.ng.

Required email configuration: RESEND_API_KEY, RESEND_FROM_EMAIL=Service Centre NG <info@servicecentre.com.ng>, CONTACT_ALERT_EMAIL=info@servicecentre.com.ng. Set these in the hosting environment as well as locally. Keep credentials private.

## Content and support

Service overviews and industry pages use src/data. Published guides use Sanity. Live chat and AI support use tawk.to.

## Search readiness

Canonical website: https://servicecentre.ng. Set SITE_INDEXABLE=true in the production hosting environment when the website is ready to launch. Keep previews and local development non-indexable. Sitemap: /sitemap.xml (including page images). Internal admin, Studio and API endpoints stay out of search.
