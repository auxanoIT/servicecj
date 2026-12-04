"use client";

import {
  ExternalLink,
  HelpCircle,
  Inbox,
  Menu,
  Settings,
  X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { AdminLogoutButton } from "@/components/admin/admin-logout-button";
import { SiteLogo } from "@/components/site/site-logo";
import { Button } from "@/components/ui/button";
import { type AdminSession } from "@/lib/server/auth/session";

const adminNavSections = [{label:"Service Centre",links:[{href:"/admin/enquiries",label:"Enquiries",icon:Inbox},{href:"/admin/settings",label:"Settings",icon:Settings}]}];

const TOUR_STORAGE_KEY = "service-centre-enquiries-help-v1";

function AdminNavigation({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="grid gap-6" aria-label="Admin navigation">
      {adminNavSections.map((section) => (
        <div key={section.label}>
          <p className="px-3 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/38">{section.label}</p>
          <div className="mt-2 grid gap-1">
            {section.links.map((item) => {
              const active = pathname === item.href || (item.href !== "/admin/dashboard" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-admin-tour={item.href.replace("/admin/", "")}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    active
                      ? "bg-white text-[#073d2d] shadow-sm"
                      : "text-white/68 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <item.icon className={`h-4 w-4 ${active ? "text-primary" : "text-white/48 group-hover:text-white/80"}`} aria-hidden />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function AdminShell({
  session,
  children
}: {
  session: AdminSession;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (window.localStorage.getItem(TOUR_STORAGE_KEY) !== "completed") {
        if (window.innerWidth < 1024) setMobileMenuOpen(true);
        setTourOpen(true);
      }
    }, 250);

    return () => window.clearTimeout(timer);
  }, []);

  function closeTour() {
    window.localStorage.setItem(TOUR_STORAGE_KEY, "completed");
    setTourOpen(false);
    if (window.innerWidth < 1024) setMobileMenuOpen(false);
  }

  function startTour() {
    if (window.innerWidth < 1024) {
      setMobileMenuOpen(true);
      window.setTimeout(() => setTourOpen(true), 100);
      return;
    }

    setTourOpen(true);
  }

  return (
    <div className="min-h-screen bg-[#f2f5f3]">
      <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border bg-white lg:hidden"
              aria-label="Open admin navigation"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
            <Link href="/admin/dashboard" className="inline-flex items-center gap-3">
              <SiteLogo size="small" />
              <span className="hidden rounded-full bg-secondary px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-primary sm:inline-flex">
                Admin
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button type="button" variant="ghost" size="sm" onClick={startTour} className="hidden sm:inline-flex">
              <HelpCircle aria-hidden />
              Quick tour
            </Button>
            <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
              <Link href="/" target="_blank">
                Storefront
                <ExternalLink aria-hidden />
              </Link>
            </Button>
            <div className="hidden border-l pl-3 lg:block">
              <p className="max-w-40 truncate text-sm font-semibold">{session.name}</p>
              <p className="max-w-40 truncate text-xs text-muted-foreground">{session.role}</p>
            </div>
            <AdminLogoutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-8 lg:py-8">
        <aside className="hidden h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl bg-[#073d2d] p-4 shadow-[0_20px_55px_rgba(7,61,45,0.15)] lg:sticky lg:top-24 lg:block">
          <AdminNavigation pathname={pathname} />
        </aside>

        <main className="min-w-0 rounded-2xl border bg-white p-5 shadow-[0_12px_40px_rgba(20,54,41,0.055)] sm:p-7 lg:p-8">
          {children}
        </main>
      </div>

      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close admin navigation"
          />
          <aside className="absolute inset-y-0 left-0 w-[min(320px,88vw)] overflow-y-auto bg-[#073d2d] px-4 py-5 shadow-2xl">
            <div className="mb-7 flex items-center justify-between">
              <span className="rounded-lg bg-white px-3 py-2">
                <SiteLogo size="small" />
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white"
                aria-label="Close admin navigation"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <AdminNavigation pathname={pathname} onNavigate={() => setMobileMenuOpen(false)} />
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.setTimeout(() => {
                  setMobileMenuOpen(true);
                  setTourOpen(true);
                }, 50);
              }}
              className="mt-7 flex w-full items-center gap-3 rounded-xl border border-white/10 px-3 py-3 text-sm font-medium text-white/75"
            >
              <HelpCircle className="h-4 w-4" aria-hidden />
              Replay quick tour
            </button>
          </aside>
        </div>
      ) : null}

      {tourOpen && <div role="dialog" aria-label="Enquiry dashboard help" className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-6"><div className="max-w-lg rounded-xl bg-white p-8 text-[#08234a]"><h2 className="text-2xl font-semibold">Manage customer enquiries</h2><p className="mt-4">Open Enquiries to review customer contact details, complete requirements and the enquiry reference. Use Reply by email or call the customer to follow up.</p><button onClick={closeTour} className="mt-6 rounded bg-[#0075ed] px-5 py-3 text-white">Got it</button></div></div>}
    </div>
  );
}
