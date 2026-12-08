import Image from "next/image";
import { CheckCircle2, Mail, MapPin, MessageSquare, MessagesSquare, Phone } from "lucide-react";
import { BookingForm } from "@/components/contact/booking-form";
import { BusinessHours } from "@/components/site/business-hours";
import styles from "@/components/contact/booking-page.module.css";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";

export const metadata = buildMetadata({ title: "Request a Quote | Service Centre NG", description: "Enquire about laptop and desktop sales, computer repairs, maintenance, printers, networks, CCTV and IT support. Contact the Service Centre team.", path: "/contact" });
const address = "Plot 131, Block B, 2nd Floor, Suite 17, Alausa Shopping Mall, Obafemi Awolowo Way, Ikeja, Lagos, Nigeria.";
export default async function ContactPage({ searchParams }: { searchParams?: Promise<{ request?: string; enquiry?: string }> }) {
 const query = searchParams ? await searchParams : undefined;
 const context = (query?.request ?? query?.enquiry ?? "").slice(0,120).replace(/[-_]+/g," ").trim();
 return <main className={styles.page}>
 <JsonLd data={breadcrumbJsonLd([{ name: "Home", href: "/" }, { name: "Request a Quote", href: "/contact" }])} />
 <header className={styles.heading}><h1>Let’s get your tech sorted.</h1><p>Buying a computer, fixing a fault or planning your IT? Tell us what you need.</p></header>
 <div className={styles.layout}>
 <aside className={styles.sidebar} aria-label="Contact our team">
 <div className={styles.talkCard}><div className={styles.talkContent}><h2>Prefer to talk?</h2><a href="tel:+2348064600743"><Phone size={23} aria-hidden /><span>0806 460 0743</span></a><a href="tel:+2348036269542"><Phone size={23} aria-hidden /><span>0803 626 9542</span></a><a href="mailto:info@servicecentre.com.ng" className={styles.email}><Mail size={23} aria-hidden /><span>info@servicecentre.com.ng</span></a><a href="tel:+2348064600743" className={styles.callButton}>Call our team</a></div><div className={styles.adviserImage}><Image src="/images/contact/service-adviser-v1.webp" alt="A friendly technology adviser at a computer service desk" fill sizes="(max-width: 760px) 100vw, 400px" /></div></div>
 <div className={styles.visitCard}><h2><MapPin size={29} aria-hidden />Visit Service Centre</h2><address>{address}</address><BusinessHours className="mt-5 border-t border-[#d6e2ef] pt-5" /><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer">Get directions</a></div>
 </aside>
 <BookingForm context={context}/>
 </div>
 <section className={styles.nextSteps} aria-labelledby="enquiry-next"><h2 id="enquiry-next">What happens next?</h2><div>{[
 {Icon:MessageSquare,title:"We review your request",text:"Your requirements help us understand what you need."},
 {Icon:MessagesSquare,title:"We discuss the options",text:"Our team confirms the scope and quotation."},
 {Icon:CheckCircle2,title:"You choose the next step",text:"We arrange the agreed supply or service."}
 ].map(({Icon,title,text})=><article key={title}><Icon size={31} strokeWidth={1.6} aria-hidden/><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
 </main>;
}
