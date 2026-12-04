import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const manifest = JSON.parse(await fs.readFile("docs/SUBSERVICE-GENERATED-IMAGES.json", "utf8"));
const originals = path.resolve("../client-materials/generated-subservices-v2");
await fs.mkdir(originals, { recursive: true });
const report = [];
for (const asset of manifest.assets) {
  const metadata = await sharp(asset.source).metadata();
  if (!metadata.hasAlpha) throw new Error(`Missing requested transparency: ${asset.key}`);
  await fs.copyFile(asset.source, path.join(originals, `${asset.key.replace("/", "--")}-v2.png`));
  let output;
  for (const [width, quality] of [[1000, 55], [1000, 45], [900, 42], [800, 36], [720, 30]]) {
    output = await sharp(asset.source).resize({ width, withoutEnlargement: true }).webp({ quality, alphaQuality: 75, effort: 6 }).toBuffer();
    if (output.length <= 80000) break;
  }
  if (output.length > 80000) throw new Error(`Asset exceeds the low-size budget: ${asset.key}`);
  await fs.writeFile(asset.output, output);
  const result = await sharp(output).metadata();
  report.push({ key: asset.key, output: asset.output, bytes: output.length, width: result.width, height: result.height, alpha: result.hasAlpha });
}
await fs.writeFile("docs/SUBSERVICE-IMAGE-SIZES.json", `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify({ images: report.length, totalBytes: report.reduce((sum, item) => sum + item.bytes, 0), largestBytes: Math.max(0, ...report.map(item => item.bytes)), allTransparent: report.every(item => item.alpha) }));
