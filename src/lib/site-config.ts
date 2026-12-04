export const site = {
  url: "https://servicecentre.com.ng",
  name: "Service Centre NG Limited",
  shortName: "Service Centre NG",
  email: "info@servicecentre.com.ng",
  phone: "+2348064600743",
  alternatePhone: "+2348036269542",
  address: "Plot 131, Block B, 2nd Floor, Suite 17, Alausa Shopping Mall, Obafemi Awolowo Way, Ikeja, Lagos, Nigeria",
} as const;

export function canonicalUrl(path = "/") { return new URL(path, site.url).toString(); }
export function isSiteIndexable(env: Record<string, string | undefined> = process.env) {
  return env.SITE_INDEXABLE === "true" && env.VERCEL_ENV !== "preview" && env.NODE_ENV !== "development";
}
export function optimiseSanityImageUrl(value: string | undefined, width = 1600) {
  if (!value?.startsWith("https://cdn.sanity.io/images/")) return value;
  const url = new URL(value);
  url.searchParams.set("w", String(width));
  url.searchParams.set("fit", "max");
  url.searchParams.set("fm", "webp");
  url.searchParams.set("q", "65");
  return url.toString();
}
