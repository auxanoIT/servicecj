import { CalendarDays, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";

import type { PolicyBlock, PolicyPageContent } from "@/lib/policies";

const policyLinks = [{ href: "/privacy-policy", label: "Privacy policy" }, { href: "/contact", label: "Contact our team" }];

function formatPolicyDate(date?: string) {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat("en-NG", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(parsed);
}

function headingId(block: PolicyBlock, index: number) {
  const slug = block.text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return slug || `section-${index + 1}`;
}

export function PolicyPageTemplate({ page }: { page: PolicyPageContent }) {
  const lastUpdated = formatPolicyDate(page.lastUpdated);
  const headings = page.body
    .map((block, index) => ({ block, index, id: headingId(block, index) }))
    .filter(({ block }) => block.style === "h2");

  return (
    <main className="min-h-screen bg-[#f5f9ff] text-[#08234a]">
      <header className="relative overflow-hidden border-b border-[#173e6a] bg-[#08234a] text-white">
        <div className="container-page relative py-14 text-center md:py-20">
          <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
            {page.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/68">
            Information about how Service Centre handles website enquiries and customer details.
          </p>
          {lastUpdated || page.version ? (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm text-white/65">
              {lastUpdated ? (
                <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1.5">
                  <CalendarDays className="h-4 w-4 text-[#8dc8ff]" aria-hidden />
                  Last updated {lastUpdated}
                </span>
              ) : null}
              {page.version ? <span className="rounded-full bg-white/8 px-3 py-1.5">Version {page.version}</span> : null}
            </div>
          ) : null}
        </div>
      </header>

      <div className="container-page grid gap-8 py-12 md:py-16 lg:grid-cols-[250px_minmax(0,1fr)] lg:items-start">
        <aside className="grid gap-5 lg:sticky lg:top-44 lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto">
          {headings.length ? (
            <nav className="rounded-2xl border bg-white p-5 shadow-[0_12px_35px_rgba(20,54,41,0.05)]" aria-label="On this page">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">On this page</p>
              <div className="mt-4 grid gap-1">
                {headings.map(({ block, id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="rounded-lg border-l-2 border-transparent px-3 py-2 text-sm leading-5 text-[#506177] transition hover:border-[#006cdb] hover:bg-[#edf5ff] hover:text-[#08234a] focus-visible:outline-2 focus-visible:outline-[#006cdb]"
                  >
                    {block.text}
                  </a>
                ))}
              </div>
            </nav>
          ) : null}

          <div className="rounded-2xl bg-[#e6f1ff] p-5">
            <ShieldCheck className="h-6 w-6 text-[#006cdb]" aria-hidden />
            <h2 className="mt-4 font-semibold">Need clarification?</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Contact Service Centre if you have questions about this information.
            </p>
            <a href="mailto:info@servicecentre.com.ng" className="mt-4 inline-block break-all text-sm font-semibold text-[#0064cc] hover:underline">info@servicecentre.com.ng</a>
          </div>
        </aside>

        <article className="mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border bg-white shadow-[0_22px_65px_rgba(20,54,41,0.08)]">
          <div className="border-b border-[#dbe6f3] bg-[#f8fbff] px-6 py-5 sm:px-10 md:px-14">
            <div className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#006cdb]" aria-hidden />
              <p>
                Please review how information submitted through our website is used.
              </p>
            </div>
          </div>

          <div className="px-6 py-9 sm:px-10 sm:py-12 md:px-14 md:py-14">
            <div className="mx-auto max-w-3xl leading-8 text-[#44556d]">
              {page.body.map((block, index) => {
                const key = `${block.text}-${index}`;
                const id = headingId(block, index);

                if (block.listItem) {
                  return (
                    <div key={key} className="my-4 flex gap-4 rounded-xl bg-[#f8faf9] px-4 py-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                      <p>{block.text}</p>
                    </div>
                  );
                }

                if (block.style === "h2") {
                  return (
                    <h2
                      key={key}
                      id={id}
                      className="mb-4 mt-11 scroll-mt-48 border-t border-[#dbe6f3] pt-10 text-2xl font-semibold leading-tight tracking-tight text-[#08234a] first:mt-0 first:border-t-0 first:pt-0 md:text-3xl"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.style === "h3") {
                  return (
                    <h3 key={key} id={id} className="mb-3 mt-8 scroll-mt-24 text-xl font-semibold leading-tight text-foreground">
                      {block.text}
                    </h3>
                  );
                }

                return (
                  <p key={key} className="my-5 text-[1.02rem]">
                    {block.text}
                  </p>
                );
              })}
            </div>
          </div>

          <footer className="border-t bg-[#f8fbff] px-6 py-7 sm:px-10 md:px-14">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf5ff] text-[#006cdb]">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold">Questions about this policy?</p>
                  <p className="text-xs text-muted-foreground">Our team can help explain the next step.</p>
                </div>
              </div>
              <Link href="/contact" className="text-sm font-semibold text-[#0064cc] hover:underline">
                Speak with Service Centre
              </Link>
            </div>
          </footer>
        </article>
      </div>

      <section className="border-t bg-white">
        <div className="container-page py-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold">Questions or concerns?</h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-muted-foreground">
              Find privacy information or speak with our team.
            </p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {policyLinks.map((link) => {
              const active = link.href === `/${page.slug}`;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center justify-between rounded-xl border p-4 text-sm font-semibold transition ${
                    active ? "border-[#006cdb] bg-[#edf5ff] text-[#0064cc]" : "bg-white hover:border-[#006cdb] hover:shadow-sm"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <p className="mt-6 text-sm leading-6 text-[#506177]">You can raise a privacy concern with the <a className="text-[#0064cc] underline underline-offset-4" href="https://ndpc.gov.ng/" target="_blank" rel="noopener noreferrer">Nigeria Data Protection Commission</a>.</p>
        </div>
      </section>
    </main>
  );
}
