import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public");
async function walk(dir) { return (await Promise.all((await fs.readdir(dir, { withFileTypes: true })).map(item => item.isDirectory() ? walk(path.join(dir, item.name)) : [path.join(dir, item.name)]))).flat(); }
const files = (await walk(root)).filter(file => /\.(png|jpe?g|webp)$/i.test(file));
const changes = [];
const replacements = {};
for (const file of files) {
  const original = await fs.readFile(file);
  const relative = `/${path.relative(root, file).split(path.sep).join("/")}`;
  const keepPng = relative.startsWith("/brand/") && file.endsWith(".png");
  if (original.length <= 100000 && !keepPng) continue;
  const metadata = await sharp(original).metadata();
  let target = file;
  let output;
  if (keepPng) {
    const width = /symbol/.test(relative) ? 192 : /horizontal/.test(relative) ? 1200 : 700;
    output = await sharp(original).rotate().resize({ width, withoutEnlargement: true }).png({ palette: true, quality: 90, colours: 192, compressionLevel: 9, effort: 8 }).toBuffer();
  } else {
    if (!file.endsWith(".webp")) target = file.replace(/\.(png|jpe?g)$/i, ".webp");
    if (target !== file && await fs.stat(target).catch(() => null)) throw new Error(`Refusing to overwrite an unrelated asset: ${target}`);
    const initialWidth = /\/menu-/.test(relative) ? 800 : 1600;
    for (const [width, quality] of [[initialWidth, 62], [initialWidth, 52], [1280, 48], [1100, 44], [900, 38]]) {
      output = await sharp(original).rotate().resize({ width, withoutEnlargement: true }).webp({ quality, alphaQuality: 80, effort: 6 }).toBuffer();
      if (output.length <= 100000) break;
    }
  }
  if (output.length >= original.length) continue;
  await fs.writeFile(target, output);
  if (target !== file) { replacements[relative] = `/${path.relative(root, target).split(path.sep).join("/")}`; await fs.unlink(file); }
  changes.push({ before: relative, after: `/${path.relative(root, target).split(path.sep).join("/")}`, originalBytes: original.length, bytes: output.length, width: metadata.width, alpha: metadata.hasAlpha });
}
for (const dir of ["src", "emails", "prisma", "scripts"]) {
  for (const file of await walk(dir)) {
    if (!/\.(tsx?|[cm]?js)$/.test(file) || file.endsWith("optimise-site-images.mjs")) continue;
    const original = await fs.readFile(file, "utf8");
    let content = original;
    for (const [before, after] of Object.entries(replacements)) content = content.replaceAll(before, after);
    if (content !== original) await fs.writeFile(file, content);
  }
}
await fs.writeFile("docs/IMAGE-OPTIMISATION-AUDIT.json", `${JSON.stringify({ changes, replacements }, null, 2)}\n`);
console.log(JSON.stringify({ optimised: changes.length, beforeBytes: changes.reduce((sum, item) => sum + item.originalBytes, 0), afterBytes: changes.reduce((sum, item) => sum + item.bytes, 0), convertedToWebp: Object.keys(replacements).length }));
