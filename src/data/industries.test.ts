import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { industries, industryDirectory, homeUserIndustry } from "./industries";
import { businessIndustries } from "./business";

test("industry directory has six sectors and a separate home-user route", () => {
  assert.equal(industryDirectory.length, 6);
  assert.equal(homeUserIndustry.slug, "individuals");
  assert.ok(!new Set<string>(industryDirectory.map(item => item.slug)).has(homeUserIndustry.slug));
  assert.equal(new Set(industries.map(item => item.slug)).size, 7);
});

test("every industry card links to a registered route with its own existing image", () => {
  assert.deepEqual(businessIndustries.map(item => item.slug), industries.map(item => item.slug));
  assert.equal(new Set(industries.map(item => item.image)).size, 7);
  for (const item of industries) {
    assert.ok(existsSync(join(process.cwd(), "public", item.image)), item.image);
    assert.ok(item.text.length > 20);
    assert.ok(item.imageAlt.length > 20);
  }
});

test("existing industry URLs are preserved", () => {
  for (const slug of ["businesses", "education", "public-institutions-ngos", "individuals"]) {
    assert.ok(businessIndustries.some(item => item.slug === slug));
  }
});
