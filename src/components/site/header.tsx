"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Phone, Mail, Search, X, Menu, Laptop, Wrench, Settings, Printer, Network, ShieldCheck, Headphones, BookOpen, Newspaper, CircleHelp } from "lucide-react";
import { SiteLogo } from "./site-logo";
import { ServiceSearch } from "./service-search";
import { serviceGroups, businessIndustries, resourceLinks } from "@/data/business";
import { industries } from "@/data/industries";
import { subserviceArtwork } from "@/data/subservice-artwork";
import styles from "./header.module.css";

type Panel = "solutions" | "industries" | "resources" | "search" | null;
const icons = [Laptop,Wrench,Settings,Printer,Network,ShieldCheck,Headphones];
const tabLabels = ["Laptop & Desktop Sales","Repairs & Upgrades","IT Maintenance","Printers & Copiers","Networking & Infrastructure","CCTV & Security","IT Consultancy & Support"];
const headings = ["Find your next setup.","Get your computer working better.","Keep your equipment ready.","Keep your printing on track.","Build better connections.","Discuss your security needs.","Get practical IT guidance."];
const captions = ["For your everyday work.","More life from your computer.","Care for the tech you rely on.","Support for your daily output.","Connect your people and systems.","A clearer view of your needs.","The right help for your next step."];
const photos = ["/images/hero-services/sales-v1.webp","/images/hero-services/repairs-v1.webp","/images/hero-services/maintenance-v1.webp","/images/hero-services/printers-v1.webp","/images/hero-services/networking-v1.webp","/images/hero-services/security-v1.webp","/images/hero-services/consultancy-v1.webp"];

export function SiteHeader(){
 const [panel,setPanel]=useState<Panel>(null),[group,setGroup]=useState(0),[mobile,setMobile]=useState(false);
 const root=useRef<HTMLElement>(null),buttons=useRef<Partial<Record<NonNullable<Panel>,HTMLButtonElement|null>>>({}),tabs=useRef<(HTMLButtonElement|null)[]>([]),searchBox=useRef<HTMLDivElement>(null),mobileButton=useRef<HTMLButtonElement>(null);
 const selected=serviceGroups[group];
 function close(){setPanel(null);setMobile(false)}
 useEffect(()=>{function outside(event:PointerEvent){if(!root.current?.contains(event.target as Node))close()}function escape(event:globalThis.KeyboardEvent){if(event.key==='Escape'){if(mobile)mobileButton.current?.focus();else if(panel)buttons.current[panel]?.focus();close()}}document.addEventListener('pointerdown',outside,true);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',outside,true);document.removeEventListener('keydown',escape)}},[panel,mobile]);
 useEffect(()=>{if(panel==='search')searchBox.current?.querySelector('input')?.focus()},[panel]);
 function toggle(key:NonNullable<Panel>){setPanel(previous=>previous===key?null:key);setMobile(false)}
 function tabKey(event:KeyboardEvent<HTMLButtonElement>,index:number){let next=index;if(event.key==='ArrowRight')next=(index+1)%serviceGroups.length;else if(event.key==='ArrowLeft')next=(index+serviceGroups.length-1)%serviceGroups.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=serviceGroups.length-1;else return;event.preventDefault();setGroup(next);tabs.current[next]?.focus()}
 function trigger(key:NonNullable<Panel>,label:string){return <button type="button" ref={el=>{buttons.current[key]=el}} className={`${styles.trigger} ${panel===key?styles.active:""}`} aria-expanded={panel===key} aria-controls={`header-${key}`} onClick={()=>toggle(key)}>{label}<ChevronDown size={15} aria-hidden/></button>}
 return <header ref={root} className={styles.header}>
 {(panel||mobile)&&<button type="button" tabIndex={-1} aria-label="Close open navigation" className={styles.dismiss} onClick={close}/>}
 <div className={styles.utility}><div><span>Your Technology Partner</span><div><a href="tel:+2348064600743"><Phone size={13} aria-hidden/>0806 460 0743</a><a href="mailto:info@servicecentre.com.ng"><Mail size={14} aria-hidden/>info@servicecentre.com.ng</a></div></div></div>
 <div className={styles.bar}>
 <Link href="/" aria-label="Service Centre home" onClick={close} className={styles.logo}><SiteLogo priority/></Link>
 <nav aria-label="Business navigation" className={styles.desktop}>{trigger('solutions','Solutions')}{trigger('industries','Industries')}{trigger('resources','Resources')}<Link href="/contact" onClick={close} className={styles.trigger}>Contact</Link></nav>
 <div className={styles.actions}><button ref={el=>{buttons.current.search=el}} type="button" className={styles.iconButton} aria-label={panel==='search'?'Close search':'Search services'} aria-expanded={panel==='search'} aria-controls="header-search" onClick={()=>toggle('search')}>{panel==='search'?<X size={22}/>:<Search size={22}/>}</button><Link href="/contact" onClick={close} className={styles.quote}>Request a Quote</Link><button ref={mobileButton} type="button" className={`${styles.iconButton} ${styles.mobileToggle}`} aria-label={mobile?'Close navigation':'Open navigation'} aria-expanded={mobile} aria-controls="header-mobile" onClick={()=>{setMobile(!mobile);setPanel(null)}}>{mobile?<X/>:<Menu/>}</button></div>
 </div>
 {panel==='search'&&<div className={styles.searchPanel} id="header-search" ref={searchBox} onClick={event=>{if((event.target as HTMLElement).closest("a"))close()}}><ServiceSearch/></div>}
 {panel&&panel!=='search'&&<div className={styles.panel} id={`header-${panel}`} role="region" aria-label={panel==='solutions'?'Service solutions':panel==='industries'?'Industries':'Resources'}>
 {panel==='solutions'?<div className={styles.panelInner}>
 <div role="tablist" aria-label="Service categories" className={styles.tabs}>{serviceGroups.map((service,index)=>{const Icon=icons[index];return <button type="button" role="tab" id={`service-tab-${index}`} aria-selected={group===index} aria-controls="service-tab-panel" tabIndex={group===index?0:-1} ref={el=>{tabs.current[index]=el}} key={service.slug} className={group===index?styles.selected:""} onClick={()=>setGroup(index)} onKeyDown={event=>tabKey(event,index)}><Icon size={28} strokeWidth={1.6} aria-hidden/><span>{tabLabels[index]}</span></button>})}</div>
 <div role="tabpanel" id="service-tab-panel" aria-labelledby={`service-tab-${group}`} tabIndex={0} className={styles.serviceContent}>
 <Link href={`/services/${selected.slug}`} onClick={close} className={styles.feature}><span>View {group===0?'sales':'service'} overview</span><div className={styles.featureImage}><Image src={photos[group]} alt="" fill sizes="380px"/></div><strong>{captions[group]}</strong><p>{group===0?'New and pre-owned computers.':selected.title}</p></Link>
 <div className={styles.directory}><h2>{headings[group]}</h2><div className={styles.subservices}>{selected.items.map(item=>{const artwork=subserviceArtwork[`${selected.slug}/${item.slug}`];return <Link href={`/services/${selected.slug}/${item.slug}`} onClick={close} key={item.slug}><div><h3>{item.title}</h3><p>{item.text}</p></div>{artwork&&<div className={styles.itemImage}><Image src={artwork.image} alt="" fill sizes="140px"/></div>}</Link>})}</div></div>
 </div>
 <div className={styles.help}><p><strong>Not sure where to start?</strong> Tell us what you need.</p><Link href="/contact" onClick={close}>Talk to our team</Link></div>
 </div>:panel==='industries'?<div className={styles.panelInner}>
 <div className={styles.menuHeading}><div><h2>Technology for your world.</h2></div><Link href="/industries" onClick={close}>Explore all industries</Link></div>
 <div className={styles.industryGrid}>{industries.map(item=><Link href={`/industries/${item.slug}`} onClick={close} key={item.slug} className={styles.industryCard}><div className={styles.industryPhoto}><Image src={item.image} alt="" fill sizes="88px"/></div><div><h3>{item.title}</h3></div></Link>)}</div>
 <div className={styles.help}><p><strong>Different environments. One team to turn to.</strong></p><Link href="/contact" onClick={close}>Discuss your requirements</Link></div>
 </div>:<div className={styles.panelInner}>
 <div className={styles.resourceLayout}><div className={styles.resourceIntro}><h2>Helpful resources.</h2><Link href="/resources" onClick={close}>View all resources</Link></div><div className={styles.resourceGrid}>{resourceLinks.map((item,index)=>{const Icon=[Newspaper,BookOpen,CircleHelp][index]??BookOpen;return <Link href={item.href} onClick={close} key={item.href}><span className={styles.resourceIcon}><Icon size={24} strokeWidth={1.6} aria-hidden/></span><h3>{index===2?'FAQs':item.title}</h3></Link>})}</div></div>
 </div>}
 </div>}
 {mobile&&<nav className={styles.mobileMenu} aria-label="Mobile navigation" id="header-mobile"><details><summary>Solutions<ChevronDown size={18}/></summary><div>{serviceGroups.map(service=><details key={service.slug}><summary>{service.title}<ChevronDown size={16}/></summary><div><Link href={`/services/${service.slug}`} onClick={close}>Service overview</Link>{service.items.map(item=><Link key={item.slug} href={`/services/${service.slug}/${item.slug}`} onClick={close}>{item.title}</Link>)}</div></details>)}</div></details><details><summary>Industries<ChevronDown size={18}/></summary><div>{businessIndustries.map(item=><Link href={`/industries/${item.slug}`} key={item.slug} onClick={close}>{item.title}</Link>)}</div></details><details><summary>Resources<ChevronDown size={18}/></summary><div>{resourceLinks.map(item=><Link href={item.href} key={item.href} onClick={close}>{item.title}</Link>)}</div></details><Link href="/contact" onClick={close}>Contact</Link><Link href="/contact" onClick={close} className={styles.quote}>Request a Quote</Link></nav>}
 </header>;
}
