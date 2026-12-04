# Guided quote requests

The homepage's former service-tab section is now a guided enquiry at `/#our-services`. It has separate purchase, repair and business-service paths, including “not sure” choices. Answers remain editable before submission. Budget bands collect preferences; they are not product prices or availability promises.

Questions and plain-text summary generation live in `src/data/quote-guide.ts`. The guide uses the shared contact form and POST `/api/contact`; it does not send anything when a choice is selected. There is no external quiz service or new dependency. Existing transparent product artwork is reused.

The contact submission contains the customer's name, email, phone, optional company and editable answer summary. The server validates length and email constraints, stores the complete request in the existing ContactSubmission model, and exposes it through `/admin/enquiries`. No database migration is required. Company is stored at the beginning of the message. With a database configured, a notification failure does not discard a saved enquiry. Without a database, successful email delivery is required before returning success.

Quote emails use a dedicated plain-text notification, include all submitted details and set Reply-To to the customer. `CONTACT_ALERT_EMAIL` defaults to `info@servicecentre.com.ng`; it is separate from legacy rental-order notification recipients. Configure `RESEND_API_KEY` and a verified `RESEND_FROM_EMAIL` to activate email delivery. At implementation time neither is configured locally, so database submission is operational but email delivery remains unverified and inactive. Admin browser push continues to use its existing configuration.

The standalone contact page also uses Service Centre quote wording, current phone numbers and email. Other homepage sections are retained.

Validation: all three paths checked in the browser; purchase summary edits preserve contact fields; mobile layout checked without horizontal overflow. A labelled disposable request was submitted through the UI, verified in Neon for all answers, edited quantity, company and phone, then deleted. No email was sent. Four automated tests cover branch summaries, exclusion of old-branch answers, preservation of customer details and server validation (`npx tsx --test src/data/quote-guide.test.ts`).
