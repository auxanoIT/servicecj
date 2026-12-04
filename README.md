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

## Reference source

The original ITShop routes are archived in legacy-itshop, outside the running application. Existing database records and schema were preserved. Historical upstream documentation describes the reference project and does not define Service Centre's enabled features.
