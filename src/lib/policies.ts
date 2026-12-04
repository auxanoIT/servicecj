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
 "privacy-policy": { title:"Privacy Policy", slug:"privacy-policy", seoTitle:"Privacy Policy | Service Centre NG", seoDescription:"How Service Centre handles website enquiries and contact details.", body:[
 {style:"h2",text:"Your enquiry details"},
 {text:"When you submit a form, we receive your name, email address and any phone number, company, requirements and other details you provide. Guided forms include the answers you review before submitting."},
 {style:"h2",text:"How we use your information"},
 {text:"We use these details to review your enquiry, prepare a quotation, contact you and provide requested sales or IT support. Enquiries are saved in our administration system. Our email provider Resend sends the team notification and your acknowledgement; replies are received in our business mailbox."},
 {style:"h2",text:"Live chat"},
 {text:"Our website uses tawk.to for live chat and AI assistance. Messages and contact information you choose to share are processed by that service to help respond to your enquiry. Do not submit passwords, one-time codes or payment card information in chat or enquiry forms."},
 {style:"h2",text:"Questions about your information"},
 {text:"Contact info@servicecentre.com.ng to ask about the information you have submitted or to request a correction or deletion. Our team will review your request and explain any applicable requirements."}
 ]}
};
export function getFallbackPolicyPage(slug:string){return fallbackPolicyPages[slug]??null;}
