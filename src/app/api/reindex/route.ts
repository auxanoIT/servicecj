import { NextResponse } from "next/server";

import sitemap from "@/app/sitemap";
import { submitUrlsToIndexNow } from "@/lib/server/indexnow";

/**
 * POST /api/reindex
 *
 * Submits all public URLs to IndexNow so search engines re-crawl them.
 * Protected by a simple bearer token from ADMIN_SESSION_SECRET.
 *
 * Usage:
 *   curl -X POST https://servicecentre.com.ng/api/reindex \
 *     -H "Authorization: Bearer <ADMIN_SESSION_SECRET>"
 *
 * You can also call this from a Vercel deploy hook to auto-ping on every deploy.
 */
export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  const expectedToken = process.env.ADMIN_SESSION_SECRET;

  if (!expectedToken || authHeader !== `Bearer ${expectedToken}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const paths = (await sitemap()).map(entry => new URL(entry.url).pathname);

  const result = await submitUrlsToIndexNow(paths);

  return NextResponse.json({
    submitted: paths.length,
    ...result
  });
}
