export type PolicyBlock = {
  style?: string;
  listItem?: string;
  text: string;
};

export type PolicyPageContent = {
  title: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  body: PolicyBlock[];
  lastUpdated?: string;
  version?: string;
  noIndex?: boolean;
};

export const fallbackPolicyPages: Record<string, PolicyPageContent> = {
  "privacy-policy": {
    "title": "Privacy Policy",
    "slug": "privacy-policy",
    "seoTitle": "Privacy Policy | Service Centre NG Limited",
    "seoDescription": "How Service Centre NG Limited handles quote enquiries, contact details, email, live chat and your privacy requests.",
    "lastUpdated": "2026-12-04",
    "body": [
      {
        "style": "h2",
        "text": "Who we are"
      },
      {
        "text": "Service Centre NG Limited is responsible for personal information collected through this website for our computer sales, repairs, maintenance and IT services. This notice explains how we handle website enquiries, quote requests and support conversations."
      },
      {
        "text": "Our address is Plot 131, Block B, 2nd Floor, Suite 17, Alausa Shopping Mall, Obafemi Awolowo Way, Ikeja, Lagos, Nigeria. For privacy questions, email info@servicecentre.com.ng or call 0806 460 0743 / 0803 626 9542."
      },
      {
        "style": "h2",
        "text": "Information you share with us"
      },
      {
        "text": "When you submit an enquiry, we receive your name, email address, phone number and, if provided, company or organisation. Depending on the service selected, your request may include device models, specifications, quantity, budget, faults, equipment or team size, installation requirements, location and preferred timeline."
      },
      {
        "text": "Guided forms include the answers and message you review before sending. We also receive information you choose to share by email, phone or live chat. Please provide only information relevant to your request; do not submit passwords, one-time codes, payment card details or identity documents through these forms or chat."
      },
      {
        "style": "h2",
        "text": "How we use your information"
      },
      {
        "text": "We use your information to understand your requirements, respond to questions, prepare quotations, arrange agreed equipment supply or IT services and keep a record of our communication. We also use necessary technical information to operate and protect the website and investigate misuse."
      },
      {
        "text": "Submitting an enquiry does not automatically subscribe you to a marketing list. Any separate optional marketing activity will be explained with its own notice and appropriate choice."
      },
      {
        "style": "h2",
        "text": "Our reasons for processing"
      },
      {
        "text": "When you ask about a purchase or service, we process the information needed to take steps at your request before entering into a contract, or to carry out an agreed service. For general enquiries, administration and website security, we rely on legitimate business interests, taking account of your privacy rights."
      },
      {
        "text": "Where consent is the appropriate basis for an optional activity, you can choose whether to provide it and withdraw it later. We may also need to process or retain information to comply with a legal obligation. We do not use one blanket consent as the basis for every activity."
      },
      {
        "style": "h2",
        "text": "Enquiry records and email"
      },
      {
        "text": "Submitted enquiries are stored in our Neon/PostgreSQL database and made available to authorised staff through the administration area. Each new enquiry has a reference to help us identify it when you contact us."
      },
      {
        "text": "Resend sends your enquiry notification to our team and an acknowledgement with a copy of your submitted details to the email address you provide. Our business mailbox is hosted with Zoho Mail. Replies to the acknowledgement are directed to info@servicecentre.com.ng. Please check your email address carefully before submitting."
      },
      {
        "style": "h2",
        "text": "Live chat and AI assistance"
      },
      {
        "text": "Our website uses tawk.to for live chat and AI assistance. If you use the chat, your messages and contact details you choose to provide are processed through that service. The chat service may also process technical information such as your IP address, browser, pages visited and conversation history."
      },
      {
        "text": "An AI response is guidance, not a confirmed quotation, booking or agreement. You can ask to speak with our team or contact us directly by phone or email. Avoid sharing confidential credentials or sensitive documents in a conversation."
      },
      {
        "style": "h2",
        "text": "Cookies and technical information"
      },
      {
        "text": "Website hosting and chat services may use cookies, local storage or similar technology to maintain sessions, remember chat activity, support security and provide the requested features. Administrator sign-in uses a session cookie; administrator preferences may also be saved in the browser."
      },
      {
        "text": "You can manage cookies and site storage in your browser settings. Blocking them may affect chat, sign-in or other features. You can still contact our team by phone or email."
      },
      {
        "style": "h2",
        "text": "Service providers and international processing"
      },
      {
        "text": "We use service providers for website hosting, database storage, email delivery, business email and live chat. They process information as needed to provide these functions. Information may also be disclosed where necessary to meet a legal requirement or establish, exercise or defend legal claims."
      },
      {
        "text": "Some providers may store or process information outside Nigeria. International transfers are subject to applicable data-protection requirements. Contact us if you would like more information about the providers or safeguards relevant to your enquiry."
      },
      {
        "style": "h2",
        "text": "How long information is kept"
      },
      {
        "text": "We keep enquiry and service correspondence for as long as it is needed to handle your request, provide agreed services, maintain relevant business records or resolve a complaint or dispute. Applicable legal and accounting requirements may require some records to be retained longer."
      },
      {
        "text": "Retention depends on the type and purpose of the record; this notice does not promise one fixed deletion period for every enquiry, mailbox, chat history or backup. You can ask us to review information that is no longer needed."
      },
      {
        "style": "h2",
        "text": "Your privacy choices and rights"
      },
      {
        "text": "Subject to applicable law, you may request access to your personal information, correction of inaccurate information, deletion where appropriate, restriction of processing or a copy in a usable format where the right to data portability applies. You may also object to processing based on legitimate interests or to direct marketing."
      },
      {
        "text": "Where processing depends on consent, you may withdraw that consent without affecting the lawfulness of processing before withdrawal. These rights are not absolute: we will explain any lawful reason why a request cannot be fulfilled in full."
      },
      {
        "text": "Send requests to info@servicecentre.com.ng and include enough information to identify the enquiry, such as its reference and the email address used. We may ask for proportionate verification before disclosing or changing records. Do not email identity documents unless our team has explained why they are needed and how to share them securely."
      },
      {
        "text": "You can also raise a complaint with the Nigeria Data Protection Commission at ndpc.gov.ng. You do not have to contact us first to exercise that right."
      },
      {
        "style": "h2",
        "text": "Keeping information secure"
      },
      {
        "text": "Access to the enquiry administration area is restricted through sign-in. We use access controls and provider security features to help protect information. No website, email system or transmission method can guarantee absolute security."
      },
      {
        "text": "If you think information you shared with us has been exposed or misused, contact info@servicecentre.com.ng promptly with the relevant details."
      },
      {
        "style": "h2",
        "text": "Changes and contact"
      },
      {
        "text": "We may update this notice when our website, services or information-handling practices change. The date at the top shows when the notice was last updated."
      },
      {
        "text": "For questions about this notice or your personal information, contact Service Centre NG Limited at info@servicecentre.com.ng, 0806 460 0743 or 0803 626 9542, or write to our Alausa Shopping Mall address above."
      }
    ]
  }
};
export function getFallbackPolicyPage(slug:string){return fallbackPolicyPages[slug]??null;}
