"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { serviceGroups } from "@/data/business";

export function ServiceSearch() {
  const [query, setQuery] = useState("");
  const results = query.trim() ? serviceGroups.flatMap(group => [
    { title: group.title, href: `/services/${group.slug}` },
    ...group.items.map(item => ({ title: item.title, href: `/services/${group.slug}/${item.slug}` })),
  ]).filter(item => item.title.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 6) : [];
  return <div className="relative w-full max-w-2xl">
    <div className="flex h-14 items-center gap-3 rounded-lg bg-[#eef1f2] px-5 ring-1 ring-border">
      <Search size={20} aria-hidden />
      <input aria-label="Search services" placeholder="Search computers, repairs and IT services" value={query} onChange={event => setQuery(event.target.value)} className="w-full bg-transparent text-sm outline-none" />
    </div>
    {query.trim() && <div className="absolute inset-x-0 top-full z-50 mt-2 rounded-lg border bg-white p-2 shadow-lg">
      {results.length ? results.map(item => <Link key={item.href} href={item.href} onClick={() => setQuery("")} className="block rounded px-4 py-3 text-sm hover:bg-[#edf5ff]">{item.title}</Link>) : <Link href="/contact" onClick={() => setQuery("")} className="block px-4 py-3 text-sm">Tell our team what you need →</Link>}
    </div>}
  </div>;
}
