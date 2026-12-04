import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import sharp from "sharp";
import { subserviceLandings } from "./subservice-landings";
import { subserviceArtwork } from "./subservice-artwork";
import { getServiceOverview } from "./service-overviews";

test("all subservices use distinct artwork in overview cards, banners and related-service data", () => {
  assert.equal(Object.keys(subserviceArtwork).length, subserviceLandings.length);
  assert.equal(new Set(subserviceLandings.map(item => item.image)).size, subserviceLandings.length);
  assert.equal(new Set(subserviceLandings.map(item => item.photo.image)).size, subserviceLandings.length);
  for (const item of subserviceLandings) {
    const expected = subserviceArtwork[`${item.groupSlug}/${item.slug}`];
    assert.deepEqual(item.photo, expected);
    assert.equal(item.image, expected.image);
    assert.equal(getServiceOverview(item.groupSlug)!.categories.find(card => card.slug === item.slug)!.image, expected.image);
    assert.ok(existsSync(join(process.cwd(), "public", item.image)), item.image);
    assert.ok(expected.alt.length > 20);
  }
});

test("new subservice WebPs stay within 80KB, preserve transparency and avoid oversized sources", async () => {
  const replacements = Object.values(subserviceArtwork).filter(item => item.image.endsWith("-v2.webp"));
  assert.equal(replacements.length, 30);
  for (const item of replacements) {
    const file = join(process.cwd(), "public", item.image);
    assert.ok(statSync(file).size <= 80000, item.image);
    const metadata = await sharp(file).metadata();
    assert.equal(metadata.format, "webp");
    assert.equal(metadata.hasAlpha, true, item.image);
    assert.ok(metadata.width! <= 1000, item.image);
  }
});
